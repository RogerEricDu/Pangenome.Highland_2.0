<template>
  <div>
    <div class="title">Aims and Scope</div>
  </div>
</template>

<script>
export default {

}
</script>

<style>
.title::before {
    display: block;
    content: '';
    width: 4px;
    height: 24px;
    position: absolute;
    left: 20px;
    top: 37px;
    border-radius: 1px;
    background-color: var(--subtext-color);
    background-color: rgb(40, 95, 202);
}
.title {
  background-color: rgb(246, 248, 253);
  border-radius: 5px;
  height: 60px;
  color: rgb(40, 95, 202);
  line-height: 60px;
  font-size: 28px;
  font-weight: 540;
  padding-left: 15px;
}
</style>
