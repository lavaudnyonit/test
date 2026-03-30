import { ref, computed } from 'vue';
import { fetchCountries, fetchCountryById } from './countriesService';

export function useCountries() {
  const countries = ref([]);
  const selectedCountry = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const isLoading = computed(() => loading.value);
  const hasError = computed(() => error.value !== null);

  /**
   * Load all countries
   */
  const loadCountries = async () => {
    loading.value = true;
    error.value = null;
    try {
      countries.value = await fetchCountries();
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Load a country by ID
   */
  const loadCountryById = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      selectedCountry.value = await fetchCountryById(id);
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Clear selected country
   */
  const clearSelectedCountry = () => {
    selectedCountry.value = null;
  };

  return {
    countries,
    selectedCountry,
    loading: isLoading,
    error: hasError,
    errorMessage: computed(() => error.value),
    loadCountries,
    loadCountryById,
    clearSelectedCountry,
  };
}
