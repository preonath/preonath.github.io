"""Wide website cover: 10x Visium sagittal mouse brain (anterior + posterior), jointly
clustered with Scanpy, drawn as glowing spots on black."""
import sys, os
import numpy as np
import scanpy as sc
import anndata as an
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.spatial import cKDTree

out_dir = sys.argv[1]
sc.settings.datasetdir = os.path.join(out_dir, "data")

parts = []
for name in ["V1_Mouse_Brain_Sagittal_Anterior", "V1_Mouse_Brain_Sagittal_Posterior"]:
    a = sc.datasets.visium_sge(name, include_hires_tiff=False)
    a.var_names_make_unique()
    a.obs["section"] = name.rsplit("_", 1)[1]
    a.obsm["xy"] = a.obsm["spatial"].astype(float)
    parts.append(a)
ad = an.concat(parts, join="inner", index_unique="-")
ad.obsm["xy"] = np.vstack([p.obsm["xy"] for p in parts])

sc.pp.filter_genes(ad, min_cells=10)
sc.pp.normalize_total(ad, target_sum=1e4)
sc.pp.log1p(ad)
sc.pp.highly_variable_genes(ad, n_top_genes=2000, flavor="seurat")
h = ad[:, ad.var.highly_variable].copy()
sc.pp.scale(h, max_value=10)
sc.tl.pca(h, n_comps=30)
sc.pp.neighbors(h, n_neighbors=15)
sc.tl.leiden(h, resolution=0.8, flavor="igraph", n_iterations=2, directed=False)
ad.obs["cluster"] = h.obs["leiden"].values
print("spots", ad.n_obs, "clusters", ad.obs["cluster"].nunique())

# layout: anterior on the left, posterior on the right, y flipped to plot coords
xy = ad.obsm["xy"].copy()
xy[:, 1] = -xy[:, 1]
ant = (ad.obs["section"] == "Anterior").values
post = ~ant
w_ant = xy[ant, 0].max() - xy[ant, 0].min()
xy[ant, 0] -= xy[ant, 0].min()
xy[post, 0] -= xy[post, 0].min()
xy[post, 0] += w_ant * 1.02
for m in (ant, post):
    xy[m, 1] -= np.median(xy[m, 1])

# spot spacing in data units
d = np.median(cKDTree(xy).query(xy, k=2)[0][:, 1])

cats = ad.obs["cluster"].astype("category").cat.categories
pal = plt.get_cmap("turbo")(np.linspace(0.06, 0.96, len(cats)))
rng = np.random.default_rng(11); rng.shuffle(pal)
col = np.array([dict(zip(cats, pal))[c] for c in ad.obs["cluster"]])

xmin, xmax = xy[:, 0].min(), xy[:, 0].max()
ymin, ymax = xy[:, 1].min(), xy[:, 1].max()
padx = (xmax - xmin) * 0.05
W = 24.0
data_w = (xmax - xmin) + 2 * padx
data_h = (ymax - ymin) * 1.12
H = W * data_h / data_w
cy = (ymax + ymin) / 2

fig = plt.figure(figsize=(W, H), facecolor="black")
ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor("black")
ax.set_xlim(xmin - padx, xmax + padx); ax.set_ylim(cy - data_h / 2, cy + data_h / 2)
ax.set_aspect("equal"); ax.axis("off")
# points per data unit -> marker size so neighbouring spots nearly touch
ppd = (W * 72) / data_w
r = d * ppd
ax.scatter(xy[:, 0], xy[:, 1], c=col, s=(r * 1.6) ** 2, alpha=0.08, linewidths=0)   # glow
ax.scatter(xy[:, 0], xy[:, 1], c=col, s=(r * 0.62) ** 2, alpha=0.95, linewidths=0)  # spots
fig.savefig(os.path.join(out_dir, "brain_spatial_cover.jpg"), dpi=100, facecolor="black",
            pil_kwargs={"quality": 86, "optimize": True, "progressive": True})
print("saved")
