<template>
  <footer class="py-3">
    <div class="container-footer">
      <div class="row">
        <div class="col-12 col-md-6 prslLeftFooter">
          <p class="mb-0">
            Copyright &copy; 2026 Sistema de Gestão de Propostas. Todos os
            direitos reservados.
          </p>
        </div>
        <div class="col-12 col-md-6 text-md-right prslRightFooter">
          <p class="mb-0">Programação Web Avançada. Filipe Ramos (2501446).</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
};
</script>

<style scoped>
.container-footer {
  padding: 0 20px;
}
.prslLeftFooter,
.prslRightFooter {
  font-size: 12px;
}
.prslLeftFooter {
  text-align: left;
}
.prslRightFooter {
  text-align: right;
}

@media screen and (max-width: 767px) {
  .prslLeftFooter,
  .prslRightFooter {
    font-size: 10px;
    text-align: left;
  }
}
</style>
