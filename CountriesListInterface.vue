<template>
  <div class="countries-list-container">
    <div class="countries-header">
      <h2>Countries</h2>
      <button @click="loadCountries" :disabled="loading" class="refresh-button">
        {{ loading ? 'Loading...' : 'Load Countries' }}
      </button>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="error-message">
      {{ errorMessage }}
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      Loading countries...
    </div>

    <!-- Countries List -->
    <div v-if="countries.length && !loading" class="countries-grid">
      <div v-for="country in countries" :key="country.id" class="country-card">
        <h3>{{ country.name }}</h3>
        <p v-if="country.code" class="country-code">Code: {{ country.code }}</p>
        <button @click="viewCountryDetails(country.id)" class="view-more-button">
          View More
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!loading && countries.length === 0" class="empty-message">
      <p>No countries found. Click "Load Countries" to fetch data.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { fetchCountries } from './countriesService';

const countries = ref([]);
const loading = ref(false);
const error = ref(null);

const emit = defineEmits(['view-country']);

const errorMessage = computed(() => error.value);

const loadCountries = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await fetchCountries();
    // Handle both array and object responses
    countries.value = Array.isArray(response) ? response : response.data || [];
    console.log('Countries loaded:', countries.value);
  } catch (err) {
    error.value = err.message;
    console.error('Error loading countries:', err);
  } finally {
    loading.value = false;
  }
};

const viewCountryDetails = (countryId) => {
  emit('view-country', countryId);
};

// Load countries on component mount
import { onMounted } from 'vue';
onMounted(() => {
  loadCountries();
});
</script>

<style scoped>
.countries-list-container {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.countries-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.countries-header h2 {
  margin: 0;
  color: #333;
  font-size: 28px;
}

.refresh-button {
  padding: 10px 20px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s;
}

.refresh-button:hover:not(:disabled) {
  background-color: #5568d3;
}

.refresh-button:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.error-message {
  padding: 15px;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  margin-bottom: 20px;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 16px;
}

.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.country-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s, transform 0.3s;
}

.country-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.country-card h3 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 18px;
}

.country-code {
  color: #666;
  margin: 8px 0;
  font-size: 14px;
}

.view-more-button {
  width: 100%;
  padding: 10px;
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 15px;
  transition: background-color 0.3s;
}

.view-more-button:hover {
  background-color: #229954;
}

.empty-message {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 16px;
}
</style>
