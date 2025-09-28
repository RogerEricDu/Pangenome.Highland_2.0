<template>
  <div>
    <!-- 访客统计曲线图 -->
    <div>
      <div class="title">Visiting Statistics</div>
      <div class="visiting-type" style="text-align:center;margin-top:20px">
        <span :class="{ 'active-type': activeType === 'day' }" @click="activeType='day';fetchViewData()">Day</span>
        <span :class="{ 'active-type': activeType === 'week' }" @click="activeType='week';fetchViewData()">Week</span>
        <span :class="{ 'active-type': activeType === 'month' }" @click="activeType='month';fetchViewData()">Month</span>
        <span :class="{ 'active-type': activeType === 'year' }" @click="activeType='year';fetchViewData()">Year</span>
      </div>
      <div style="padding-top: 30px;display: flex;justify-content: space-between;">
        <div>
          <div class="box-container chart">
            <div id="main" style="width: 650px;height:400px;" />
          </div>
        </div>
        <div>
          <div :class="{'active-matric': matric === 'pv'}" class="box-container vs-count" @click="matric = 'pv';initChart()">
            <h3>Page View</h3>
            <h1>{{ pv.cur }}</h1>
            <div class="bottom-tag">{{ 'Last ' + activeType }}: {{ pv.last }}</div>
            <div class="bottom-tag">Total: {{ pv.total }}</div>
          </div>
          <div :class="{'active-matric': matric === 'ipv'}" class="box-container vs-count" @click="matric = 'ipv';initChart()">
            <h3>IP Page View</h3>
            <h1>{{ ipv.cur }}</h1>
            <div class="bottom-tag">{{ 'Last ' + activeType }}: {{ ipv.last }}</div>
            <div class="bottom-tag">Total: {{ ipv.total }}</div>
          </div>
          <div :class="{'active-matric': matric === 'tv'}" class="box-container vs-count" @click="matric = 'tv';initChart()">
            <h3>Analysis Tool Usage</h3>
            <h1>{{ tv.cur }}</h1>
            <div class="bottom-tag">{{ 'Last ' + activeType }}: {{ tv.last }}</div>
            <div class="bottom-tag">Total: {{ tv.total }}</div>
          </div>
        </div>
      </div>
    </div>
    <div />

  </div>
</template>

<style>
.echarts {
  width: 100%;
  height: 100%;
}
</style>

<script>
import * as echarts from 'echarts'
import { getViews } from '@/api/view'

export default {
  data() {
    return {
      activeType: 'day',
      viewsData: {},
      matric: 'pv',
      pv: {},
      tv: {},
      ipv: {}

    }
  },
  watch: {
    viewsData(newValue, oldValue) {
      this.initChart()
      this.viewDataLoaded = true
    }
  },
  mounted() {
    this.fetchViewData()
    // this.initMapScript()
  },
  methods: {
    async fetchViewData() {
      await getViews({ type: this.activeType })
        .then((response) => {
          this.viewsData = response.data
          this.pv = {
            total: this.sumArr(this.viewsData.pv),
            last: this.viewsData.pv[this.viewsData.pv.length - 2],
            cur: this.viewsData.pv[this.viewsData.pv.length - 1]
          }
          this.ipv = {
            total: this.sumArr(this.viewsData.ipv),
            last: this.viewsData.ipv[this.viewsData.ipv.length - 2],
            cur: this.viewsData.ipv[this.viewsData.ipv.length - 1]
          }
          this.tv = {
            total: this.sumArr(this.viewsData.tv),
            last: this.viewsData.tv[this.viewsData.tv.length - 2],
            cur: this.viewsData.tv[this.viewsData.tv.length - 1]
          }
        })
        .catch((error) => {
          this.$message({
            type: 'error',
            message: 'fetch view date error ' + error
          })
        })
    },
    initChart() {
      const matricDes = {
        'pv': 'Page View',
        'ipv': 'IP Page View',
        'tv': 'Tool Usage'
      }
      const myChart = echarts.init(document.getElementById('main'), null, {
        width: 650,
        height: 450
      })
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        title: {
          text: `${matricDes[this.matric]} - ${this.activeType.toUpperCase()}`
        },
        xAxis: {
          show: false,
          type: 'category',
          data: this.viewsData.name
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            label: {
              show: true,
              position: 'top'
            },
            name: 'Page View',
            data: this.viewsData[this.matric],
            type: 'line',
            smooth: true
          }
        ]
      }
      // 使用刚指定的配置项和数据显示图表。
      myChart.setOption(option)
    },
    sumArr(arr) {
      return arr.reduce(function(prev, cur) {
        return prev + cur
      }, 0)
    }
    // initMapScript() {
    //   const script = document.createElement('script')
    //   script.src = '//rf.revolvermaps.com/0/0/1.js?i=5m67n6lygzq&amp;s=220&amp;m=0&amp;v=false&amp;r=false&amp;b=000000&amp;n=false&amp;c=ff0000'
    //   script.async = 'async'
    //   document.body.append(script)
    // }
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
.visiting-type > span {
  font-size: 18px;
  font-weight: 510;
  color: #f56c6c;
  border: 2px solid #fde2e2;
  padding: 6px 20px;
  margin-right: 10px;
  border-radius: 6px;
  cursor: pointer;
}
.active-type {
  background-color: #f56c6c !important;
  border-color: #f56c6c !important;
  color: #fff !important;
}
.vs-count {
  width: 200px;
  height: 110px;
  margin-bottom: 22px;
  padding: 10px 20px
}
.box-container {
  border:1.5px solid #E4E7ED;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .12), 0 0 6px rgba(0, 0, 0, .04);
  cursor: pointer;
}
.chart {
  /* width: 540px; */
  padding: 20px;
}
h3, h2, h1 {
  margin: 0;
}
h1 {
  color: rgb(40, 95, 202);
  font-size: 36px;
}
.bottom-tag {
  font-size: 14px;
  color: #909399;
}
.active-matric {
  background-color: #E4E7ED;
}
</style>
