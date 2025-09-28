<template>
  <div>
    <div class="title">Contact Us</div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;margin-top: 20px;">
      <div v-for="item in descriptions" :key="item.title" class="icon-group">
        <div class="icon-border">
          <img class="icon-img" :src="item.svg">
        </div>
        <div style="width:420px">
          <p class="icon-title">{{ item.title }}</p>
          <h4>{{ item.content }}</h4>
        </div>
      </div>
    </div>
    <img :src="require('@/assets/img/map.png')" style="width:100%;margin-top:20px">
  </div>
</template>

<script>
import { adminEmail } from '@/utils/constants'
export default {
  data() {
    return {
      adminEmail,
      descriptions: [
        { title: 'Group', content: 'Human Population Omics Group', svg: require('@/assets/icon/Team.svg') },
        { title: 'Institution', content: 'Fudan University', svg: require('@/assets/icon/institution.svg') },
        { title: 'Email', content: adminEmail, svg: require('@/assets/icon/mail.svg') },
        { title: 'Address', content: 'School of Life Sciences, Song Hu Road 2005, Fudan University (Jiangwan Campus), Shanghai, China, 200438', svg: require('@/assets/icon/address.svg') }
      ]
    }
  },
  mounted() {
  }
}
</script>

<style scoped>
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
.icon-group {
 display: flex;
 justify-content: space-between;
 width: 490px;
 margin-bottom: 20px;
}

.icon-title {
  margin-top: 7px;
  margin-bottom: 2px;
  color: #909399;
}
.icon-img {
    display: inline-block;
    height: 30px;
    width: 30px;
    position:absolute;
    margin: auto;
}
.icon-border {
  display:flex;
  justify-content:center;
  align-items:center;
  border-radius:100%;
  border:1.5px solid #E4E7ED;
  width: 55px !important;
  height:55px;
  box-shadow: 0 4px 15px 0 rgba(0, 0, 0, 0.1);
}
h4 {
  margin: 0;
}
</style>
