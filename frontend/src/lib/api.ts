import { Function as CsfFunction, Category, Subcategory } from '../types';
// One list of CSF 2.0 outcomes, shared with the backend so the two can't disagree.
import coreRows from '../../../backend/seed_data.json';

// Address of the Python backend. Local development uses port 8000. The online demo
// is built without one, so it uses the built-in list and has no AI review.
const API_BASE_URL: string =
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:8000' : '');

const FUNCTIONS: CsfFunction[] = [];
const CATEGORIES: Record<string, Category[]> = {};
const SUBCATEGORIES: Record<string, Subcategory[]> = {};

for (const row of coreRows) {
  if (!CATEGORIES[row.function_id]) {
    CATEGORIES[row.function_id] = [];
    FUNCTIONS.push({ id: row.function_id, name: row.function_name });
  }
  if (!SUBCATEGORIES[row.category_id]) {
    SUBCATEGORIES[row.category_id] = [];
    CATEGORIES[row.function_id].push({ id: row.category_id, name: row.category_name, function_id: row.function_id });
  }
  SUBCATEGORIES[row.category_id].push({ id: row.subcategory_id, text: row.subcategory_text, category_id: row.category_id });
}

// Asks the backend, and uses the built-in list if the backend is off or empty.
async function getList<T>(path: string, builtIn: T[]): Promise<T[]> {
  if (!API_BASE_URL) return builtIn;
  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) throw new Error(`Backend returned ${response.status}`);
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : builtIn;
  } catch (error) {
    console.warn('Backend not available. Using the built-in CSF 2.0 list:', error);
    return builtIn;
  }
}

export function fetchFramework() {
  return getList<CsfFunction>('/framework', FUNCTIONS);
}

export function fetchCategories(functionId: string) {
  return getList<Category>(`/framework/functions/${functionId}/categories`, CATEGORIES[functionId] ?? []);
}

export function fetchSubcategories(categoryId: string) {
  return getList<Subcategory>(`/framework/categories/${categoryId}/subcategories`, SUBCATEGORIES[categoryId] ?? []);
}

export async function saveAssessment(assessment: any) {
  const response = await fetch(`${API_BASE_URL}/assessments/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(assessment),
  });
  if (!response.ok) throw new Error('Failed to save assessment');
  return response.json();
}

export async function assessEvidence(subId: string, notes: string) {
  if (!API_BASE_URL) {
    throw new Error('AI review needs the Python backend, which this online demo does not run. The README explains how to run it on your computer.');
  }
  const response = await fetch(`${API_BASE_URL}/assess-evidence/?subcategory_id=${subId}&evidence_notes=${encodeURIComponent(notes)}`, {
    method: 'POST',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'AI analysis failed');
  }
  return response.json();
}
