<template>
  <div class="app">
    <Header
      :is-logged-in="isLoggedIn"
      :current-user="currentUser"
      @logout="handleLogout"
    />

    <main class="main-content">
      <!-- Login Page -->
      <LoginInterface v-if="!isLoggedIn" @login="handleLogin" />

      <!-- Logged In Pages -->
      <template v-else>
        <!-- Countries List View -->
        <CountriesListInterface
          v-if="currentView === 'list'"
          @view-country="handleViewCountry"
        />

        <!-- Country Details View -->
        <CountryDetailsInterface
          v-if="currentView === 'details'"
          :country-id="selectedCountryId"
          @back="handleBackToList"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import LoginInterface from './LoginInterface.vue';
import Header from './Header.vue';
import CountriesListInterface from './CountriesListInterface.vue';
import CountryDetailsInterface from './CountryDetailsInterface.vue';

const isLoggedIn = ref(false);
const currentUser = ref('');
const currentView = ref('list');
const selectedCountryId = ref(null);

const handleLogin = (credentials) => {
  currentUser.value = credentials.username;
  isLoggedIn.value = true;
  currentView.value = 'list';
};

const handleLogout = () => {
  isLoggedIn.value = false;
  currentUser.value = '';
  currentView.value = 'list';
  selectedCountryId.value = null;
};

const handleViewCountry = (countryId) => {
  selectedCountryId.value = countryId;
  currentView.value = 'details';
};

const handleBackToList = () => {
  currentView.value = 'list';
  selectedCountryId.value = null;
};
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  background-color: #f5f5f5;
}
</style>
