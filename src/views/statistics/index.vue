<template>
  <div style="width: 910px; margin: 0 auto">

    <div>
      <div class="card-content">
        <!--        <h2>Statistics</h2>-->
      </div>
<!--      <div style="margin-bottom: 20px;" class="card-container">-->
<!--        <div class="card-title">-->
<!--          Sample Composition-->
<!--        </div>-->
<!--        <population-number1/>-->
<!--      </div>-->
      <div style="margin-bottom: 20px;" class="card-container">
        <div class="card-title">
          Sample Composition
        </div>
        <population-number/>
      </div>
      <div style="margin-bottom: 20px;margin-top: 20px" class="card-container">
        <div class="card-title">
          Geographical Distribution with Altitude
        </div>
        <altitude-distribution :map-data="sampleDistribution"/>
      </div>

      <div style="margin-bottom: 20px;margin-top: 20px" class="card-container">
        <div class="card-title">
          Pangenome Cumulative Growth Curve
        </div>
        <img src="@/assets/img/statitics/SampleSize.png"
             style="width:70%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      </div>

      <div style="margin-bottom: 20px;margin-top: 20px" class="card-container">
        <div class="card-title">
          Novel Sequences Category
        </div>
        <img src="@/assets/img/statitics/8.png"
             style="width:70%;border-radius: 5px;margin-top: 15px;margin-left: 35px">
      </div>

      <div style="margin-bottom: 20px;margin-top: 20px" class="card-container">
        <div class="card-title">
          Pangenome Sequence Distribution and Annotation
        </div>
        <img src="@/assets/img/statitics/0.png"
             style="width:80%;border-radius: 5px;margin-top: 15px;">
      </div>


    </div>
  </div>
</template>
<script>

import AltitudeDistribution from './components/AltitudeDistribution'
import {sampleDistribution} from '@/utils/constants'
import gsap from 'gsap'
import PopulationNumber from './components/PopulationNumber'
import PopulationNumber1 from './components/PopulationNumber1'

export default {
  components: {

    // eslint-disable-next-line vue/no-unused-components
    AltitudeDistribution,
    // eslint-disable-next-line vue/no-unused-components
    PopulationNumber,
    PopulationNumber1
  },
  data() {
    return {
      tableNums: Array.from({length: 25}, (v, k) => k),

      mapType: 'world',
      popCountInitial: 0,
      sampleCountInitial: 0,
      alleleCountInitial: 0,
      countryCountInitial: 0,
      sampleDistribution
    }
  },
  computed: {
    pc: function () {
      return this.popCount.toFixed(0)
    },
    sc: function () {
      return this.sampleCount.toFixed(0)
    },
    ac: function () {
      return this.alleleCount.toFixed(0)
    },
    cc: function () {
      return this.countryCount.toFixed(0)
    }
  },
  activated: function () {
    gsap.to(this.$data, {duration: 2, popCountInitial: this.popCount})
    gsap.to(this.$data, {duration: 2, sampleCountInitial: this.sampleCount})
    gsap.to(this.$data, {duration: 2, alleleCountInitial: this.alleleCount})
    gsap.to(this.$data, {duration: 2, countryCountInitial: this.countryCount})
  },
}
</script>

<style scoped
       SampleProportion>
.card-title {
  font-size: 24px;
  font-weight: 600;
}

.first-row > .card-container {
  width: 12%;
  min-width: 150px;
  height: 150px;
}

.second-row > .card-container {
  height: 400px;
}

.statistics-container {
  width: 1200px;
  margin: auto;
}

.card-container {
  border: 1px solid #EBEEF5;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  background-color: #fff;
  text-align: left;
  padding: 1rem;
}

.card-title::before {
  display: inline-block;
  content: '';
  width: 4px;
  height: 20px;
  margin-right: 10px;
  border-radius: 1px;
  /*background-color: var(--subtext-color);*/
  //background-color: rgb(61, 98, 62);
  background-color: rgb(40, 95, 202);
}

.card-title {
  background-color: rgb(246, 251, 253);
  border-radius: 5px;
  height: 60px;
  //color: rgb(61, 98, 62);
  color: rgb(40, 95, 202);
  line-height: 60px;
  font-size: 28px;
  font-weight: 540;
  text-align: left;
  /* margin-bottom: 20px; */
}
</style>
