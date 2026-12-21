/* Public website settings. Use HTTPS URLs or project-relative file paths.
   Leave unavailable resources empty. Never store credentials here. */
window.PFDAV = {
  groupName: 'CTG',
  members: {
    '2570161': { role: 'Contribution · 50%', github: 'https://github.com/dathuynh1108' },
    '2570083': { role: 'Contribution · 50%', github: '' }
  },
  assignments: {
    tabular: { dataset: "UCI Adult · 48,842 source rows · 14 features", description: "After duplicate and conflicting records are removed, 48,780 records are divided into new training, validation and test partitions.", datasetUrl: 'https://archive.ics.uci.edu/dataset/2/adult', notebook: 'https://github.com/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/tabular.ipynb', report: 'reports/tabular/tabular.pdf', video: 'https://youtu.be/E7UEqUSMjrA' },
    text: { dataset: "VietnamNet · 207,375 usable articles · 19 categories", description: "All 207,375 usable articles are retained. Grouped splits contain 145,164 training, 31,105 validation and 31,106 held-out test articles. Articles with identical model inputs stay in the same partition.", datasetUrl: 'https://huggingface.co/datasets/dathuynh1108/vietnamnet-news', notebook: 'https://github.com/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/text.ipynb', report: 'reports/text/text.pdf', video: 'https://youtu.be/imMz5XNcuYw' },
    image: { dataset: 'Food-101 · 101,000 food photographs · 101 dishes', description: 'After removing duplicates and conflicting labels from the training source, 68,122 images are used for training and 7,570 for validation. Evaluation uses all 25,250 images in the official test set.', datasetUrl: 'https://huggingface.co/datasets/ethz/food101', notebook: 'https://github.com/dathuynh1108/CO5177-PFDAV/blob/main/notebooks/image.ipynb', report: 'reports/image/image.pdf', video: 'https://youtu.be/ZUtXiTFenY0' }
  }
};
