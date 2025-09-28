<template>
  <div class="header-wrapper">
    <div class="header-container">
      <p class="header">
        {{ text }}
        <i v-if="path" style="font-size:16px;margin-left:8px;display: block;" class="el-icon-question question" @click="handleHelp" />
<!--        小问号-->
      </p>
      <p v-if="subText" style="margin-top:5px"> {{ subText }} </p>
    </div>
  </div>

</template>

<script>
export default {
  name: 'HeaderTitleTwo',
  props: {
    text: {
      required: true,
      type: String
    },
    subText: {
      required: false,
      type: String,
      default: ''
    },
    path: {
      required: false,
      type: String,
      default: ''
    }
  },
  methods: {
    handleHelp() {
      this.$router.push({
        path: this.path
      })
    }
  }
}
</script>


<style scoped>
.header-wrapper {

  background-color: rgb(32, 56, 110);

}
.header-container {
  padding: 0.3rem 0rem;
  width: 1200px;
  /* border-radius: 0.5rem; */
  /* margin: 2rem 0rem 0rem; */
  align-items: center;
  color: #303133;
  text-align: left;
  /*margin: 0 auto;*/
  margin-left: 30px;

}
.header {
  font-size: 2rem;
  font-weight: 600;
  display: inline;
  text-shadow: 2px 2px 2px rgb(0 0 0 / 10%);
  display: flex;
  align-items: center;
}
p {
  margin: 0;
  color: #ffab13;
}
.question {
  cursor: pointer;
}
</style>
