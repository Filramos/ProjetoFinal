<template>
  <div
    class="reset-password-page d-flex align-items-center justify-content-center"
  >
    <div class="container d-flex flex-column align-items-center">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-uab-navy">Nova Password</h2>
        <p class="text-muted small">
          Crie uma senha forte para proteger a sua conta.
        </p>
      </div>

      <div class="auth-card bg-white p-4 p-md-5 rounded-4 shadow-lg border-0">
        <form @submit.prevent="resetPassword">
          <div class="mb-3">
            <label class="form-label small fw-bold text-muted"
              >NOVA PASSWORD</label
            >
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0"
                ><i class="fas fa-lock text-muted"></i
              ></span>
              <input
                v-model="newPassword"
                type="password"
                class="form-control bg-light border-start-0"
                placeholder="password here"
                required
              />
            </div>
          </div>

          <div class="mb-4">
            <label class="form-label small fw-bold text-muted"
              >CONFIRMAR PASSWORD</label
            >
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0"
                ><i class="fas fa-check-double text-muted"></i
              ></span>
              <input
                v-model="confirmNewPassword"
                type="password"
                class="form-control bg-light border-start-0"
                placeholder="password here"
                required
              />
            </div>
          </div>

          <div class="d-flex gap-3">
            <router-link
              to="/"
              class="btn btn-outline-secondary w-50 py-2 fw-bold rounded-3"
            >
              CANCELAR
            </router-link>
            <button
              type="submit"
              class="btn btn-uab-blue w-50 py-2 fw-bold rounded-3 shadow-sm"
            >
              ALTERAR <i class="fas fa-save ms-2 small"></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reset-password-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}

.text-uab-navy {
  color: #2c3e50;
}
.btn-uab-blue {
  background-color: #1a73e8;
  color: white;
  border: none;
  transition: all 0.3s;
}
.btn-uab-blue:hover {
  background-color: #1557b0;
  transform: translateY(-1px);
}

.auth-card {
  width: 100%;
  max-width: 450px;
}

.form-control:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 0.25rem rgba(26, 115, 232, 0.1);
}
</style>
