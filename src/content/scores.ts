/** Test-set results saved in the notebooks of the Multiple-Disease-Prediction-System repository. */
export const diseaseScores = [
  { name: 'Kidney disease', accuracy: 94.2, model: 'Decision tree', records: 400, tested: 120 },
  { name: 'Breast cancer', accuracy: 93.9, model: 'Logistic regression', records: 569, tested: 114 },
  { name: 'Lung cancer', accuracy: 92.9, model: 'Linear SVM', records: 276, tested: 56 },
  { name: 'Heart disease', accuracy: 82.0, model: 'Linear SVM', records: 303, tested: 61 },
  { name: 'Diabetes', accuracy: 77.3, model: 'Linear SVM', records: 768, tested: 154 },
  { name: 'Liver disease', accuracy: 71.6, model: 'Logistic regression', records: 583, tested: 116 },
];

/** Confusion matrix saved in the cats and dogs notebook: 5,000 held-back photos. */
export const petMatrix = { catAsCat: 2483, catAsDog: 32, dogAsCat: 35, dogAsDog: 2450 };
