<template>
  <div class="country-details-container">
    <div class="country-header">
      <button @click="goBack" class="back-button">← Back to Countries</button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">
      Loading country details...
    </div>

    <!-- Error Message -->
    <div v-if="error && !loading" class="error-message">
      {{ errorMessage }}
    </div>

    <!-- Country Details -->
    <div v-if="country && !loading" class="country-details-card">
      <h2>{{ country.name }}</h2>

      <div class="details-grid">
        <div v-if="country.code" class="detail-item">
          <label>Country Code</label>
          <p>{{ country.code }}</p>
        </div>

        <div v-if="country.id" class="detail-item">
          <label>ID</label>
          <p>{{ country.id }}</p>
        </div>

        <div v-if="country.capital" class="detail-item">
          <label>Capital</label>
          <p>{{ country.capital }}</p>
        </div>

        <div v-if="country.region" class="detail-item">
          <label>Region</label>
          <p>{{ country.region }}</p>
        </div>

        <div v-if="country.population" class="detail-item">
          <label>Population</label>
          <p>{{ formattedPopulation }}</p>
        </div>

        <div v-if="country.area" class="detail-item">
          <label>Area (km²)</label>
          <p>{{ country.area }}</p>
        </div>

        <div v-if="country.languages" class="detail-item full-width">
          <label>Languages</label>
          <p>{{ country.languages }}</p>
        </div>

        <div v-if="country.timezone" class="detail-item full-width">
          <label>Timezone</label>
          <p>{{ country.timezone }}</p>
        </div>

        <div v-if="country.currency" class="detail-item full-width">
          <label>Currency</label>
          <p>{{ country.currency }}</p>
        </div>
      </div>

      <!-- Raw JSON for debugging -->
      <details class="raw-data">
        <summary>View Raw Data</summary>
        <pre>{{ JSON.stringify(country, null, 2) }}</pre>
      </details>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { fetchCountryById } from './countriesService';

const props = defineProps({
  countryId: {
    type: Number,
    required: true,
  },
});

const emit = defineEmits(['back']);

const country = ref(null);
const loading = ref(false);
const error = ref(null);

const errorMessage = computed(() => error.value);

const formattedPopulation = computed(() => {
  if (!country.value?.population) return 'N/A';
  return new Intl.NumberFormat().format(country.value.population);
});

const loadCountryDetails = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await fetchCountryById(props.countryId);
    country.value = Array.isArray(response) ? response[0] : response.data || response;
    console.log('Country details loaded:', country.value);
  } catch (err) {
    error.value = err.message;
    console.error('Error loading country details:', err);
  } finally {
    loading.value = false;
  }
};

const goBack = () => {
  emit('back');
};

onMounted(() => {
  loadCountryDetails();
});
</script>

<style scoped>
.country-details-container {
  padding: 30px;
  max-width: 800px;
  margin: 0 auto;
}

.country-header {
  margin-bottom: 25px;
}

.back-button {
  padding: 10px 20px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s;
}

.back-button:hover {
  background-color: #5568d3;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 16px;
}

.error-message {
  padding: 15px;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  margin-bottom: 20px;
}

.country-details-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.country-details-card h2 {
  margin: 0 0 25px 0;
  color: #333;
  font-size: 28px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 15px;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.detail-item {
  display: flex;
  flex-direction: column;
}

.detail-item.full-width {
  grid-column: 1 / -1;
}

.detail-item label {
  font-weight: 600;
  color: #555;
  margin-bottom: 5px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-item p {
  margin: 0;
  color: #333;
  font-size: 16px;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 4px;
  border-left: 3px solid #667eea;
}

.raw-data {
  margin-top: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.raw-data summary {
  font-weight: 600;
  color: #667eea;
  user-select: none;
}

.raw-data pre {
  margin-top: 10px;
  padding: 10px;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.4;
}
</style>
