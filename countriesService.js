const API_BASE_URL = 'http://localhost:9099/locations-management/v1';

/**
 * Fetch all countries
 * @returns {Promise<Array>} List of countries
 */
export async function fetchCountries() {
  try {
    const response = await fetch(`${API_BASE_URL}/countries`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
}

/**
 * Fetch a country by ID
 * @param {number} id - Country ID
 * @returns {Promise<Object>} Country details
 */
export async function fetchCountryById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/countries/id/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching country with ID ${id}:`, error);
    throw error;
  }
}
