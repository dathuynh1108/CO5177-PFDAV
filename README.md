# CO5177 · PFDAV

Coursework for **Programming Foundations for Data Analysis and Visualization**, semester 261, Ho Chi Minh City University of Technology, VNU-HCM.

**Team CTG:** Huỳnh Thành Đạt (2570161) and Lương Minh Duy (2570083).

[Course website](https://dathuynh1108.github.io/CO5177-PFDAV/) · [Assignment brief](assignments/assignment-vne-v4.pdf) · [Combined report](reports/overview/CTG-report.pdf)

| Study | Notebook | Report |
| --- | --- | --- |
| Tabular · UCI Adult | [Notebook](notebooks/tabular.ipynb) · [Colab](https://colab.research.google.com/github/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/tabular.ipynb) | [PDF](reports/tabular/tabular.pdf) |
| Text · VietnamNet News / PhoBERT Base v2 | [Notebook](notebooks/text.ipynb) · [Colab](https://colab.research.google.com/github/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/text.ipynb) | [PDF](reports/text/text.pdf) |
| Image · Food-101 / ResNet18 | [Notebook](notebooks/image.ipynb) · [Colab](https://colab.research.google.com/github/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/image.ipynb) | [PDF](reports/image/image.pdf) |

Each notebook contains its own data preparation, models, training, evaluation and plots. Open a notebook in Jupyter or Colab and run its cells in order; the notebook does not import project code or require other repository files. Reports are written in Vietnamese; notebooks and the website use English. See [AI use disclosure](AI_USE_REPORT.md).

The original experiments use Python 3.12. The extended Tabular notebook was also run on Python 3.13.7 with scikit-learn 1.8.0. Its first run downloads the UCI archive to `build/adult.zip` relative to the notebook working directory and verifies its checksum. Tabular runs on CPU; a GPU is recommended for Text and Image. Each notebook installs its Python libraries in its first setup cell. To run Text locally, install Java. The first Text run also uses `wget` to download the VnCoreNLP models. For a local session, start JupyterLab from the repository root, open a notebook and select **Run all**:

```bash
python -m pip install jupyterlab
python -m jupyter lab
```

To serve the website locally:

```bash
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The static website requires no build step.
