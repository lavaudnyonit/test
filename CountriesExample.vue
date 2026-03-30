<template>
  <div class="countries-container">
    <!-- Countries List Section -->
    <section class="section">
      <h2>Countries</h2>
      <button @click="loadCountries" :disabled="loading">
        {{ loading ? 'Loading...' : 'Load Countries' }}
      </button>

      <div v-if="error" class="error-message">
        {{ errorMessage }}
      </div>

      <ul v-if="countries.length" class="countries-list">
        <li v-for="country in countries" :key="country.id">
          <button @click="loadCountryById(country.id)">
            {{ country.name || country.id }}
          </button>
        </li>
      </ul>
      <p v-else-if="!loading" class="empty-message">No countries loaded</p>
    </section>

    <!-- Selected Country Section -->
    <section v-if="selectedCountry" class="section">
      <h3>Selected Country</h3>
      <div class="country-details">
        <pre>{{ JSON.stringify(selectedCountry, null, 2) }}</pre>
      </div>
      <button @click="clearSelectedCountry">Clear</button>
    </section>
  </div>
</template>

<script setup>
import { useCountries } from './useCountries';

const {
  countries,
  selectedCountry,
  loading,
  error,
  errorMessage,
  loadCountries,
  loadCountryById,
  clearSelectedCountry,
} = useCountries();
</script>

<style scoped>
.countries-container {
  padding: 20px;
  font-family: sans-serif;
}

.section {
  margin-bottom: 30px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

button:hover:not(:disabled) {
  background-color: #0056b3;
}

.countries-list {
  list-style: none;
  padding: 0;
  margin-top: 15px;
}

.countries-list li {
  margin: 8px 0;
}

.countries-list button {
  width: 100%;
  text-align: left;
}

.error-message {
  padding: 10px;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  margin-top: 10px;
}

.empty-message {
  color: #666;
  font-style: italic;
}

.country-details {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  margin: 15px 0;
}

.country-details pre {
  margin: 0;
  font-size: 12px;
}
</style>
