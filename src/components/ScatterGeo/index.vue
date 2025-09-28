<template>
  <div class="map-container">
    <div
      :id="mapType + 'Container'"
      :style="mapStyle"
    />
  </div>
</template>
<script>
import * as echarts from 'echarts'
import axios from 'axios'

export default {
  name: 'ScatterGeo',
  components: {},
  props: {
    mapType: {
      required: true,
      type: String
    },
    data: {
      required: true,
      type: Array
    },
    mapStyle: {
      required: false,
      type: String,
      default: 'width:1200px;height:500px;min-height:400px'
    },
    visualText: {
      required: false,
      type: String,
      default: 'Frequency'
    },
    zoom: {
      required: false,
      type: Number,
      default: 1.2
    },
    center: {
      required: false,
      type: Array,
      default: undefined
    }
  },
  mounted() {
    const chart = echarts.init(document.getElementById(this.mapType + 'Container'))
    axios.get('/public/static/map/china.json')
      .then(response => {
        echarts.registerMap('china', response.data, {})
        this.initMap(chart)
      })
      .catch(error => {
        console.log(error)
      })
  },
  methods: {
    initMap(chart) {
      const dataValue = this.data
      const freqs = dataValue.map(item => {
        return item[4]
      })
      let maxFreq = Math.max(...freqs)
      let minFreq = Math.min(...freqs)
      if (maxFreq === minFreq) {
        maxFreq = 1
        minFreq = 0
      }
      const option = {
        tooltip: {
          show: false
        },
        toolbox: {
          show: true,
          left: 'left',
          feature: {
            restore: {
              show: true
            },
            dataView: {
              show: true
            },
            saveAsImage: {
              type: 'jpg',
              pixelRatio: 3
            }
          }
        },
        geo: {
          map: this.mapType,
          roam: true,
          center: this.center,
          zoom: this.zoom,
          itemStyle: {
            borderColor: '#fff',
            areaColor: 'rgb(219,209,197)',
            borderWidth: 1.2
          },
          emphasis: {
            itemStyle: {
              areaColor: 'rgb(223,164,113)',
              borderColor: '#fff',
              shadowColor: 'rgba(0, 0, 0, 0.1)'
            },
            label: {
              show: true,
              color: '#000'
            }
            // focus: 'self'
          },
          nameMap: {
            '安徽省': 'Anhui',
            '新疆维吾尔自治区': 'Xinjiang',
            '西藏自治区': 'Tibet',
            '青海省': 'Qinghai',
            '甘肃省': 'Gansu',
            '四川省': 'Sichuan',
            '云南省': 'Yunnan',
            '宁夏回族自治区': 'Ningxia',
            '内蒙古自治区': 'Inner Mongoria',
            '陕西省': 'Shaanxi',
            '重庆市': 'Chongqing',
            '贵州省': 'Guizhou',
            '广西壮族自治区': 'Guangxi',
            '湖南省': 'Hunan',
            '湖北省': 'Hubei',
            '河南省': 'Henan',
            '河北省': 'Hebei',
            '山西省': 'Shanxi',
            '山东省': 'Shandong',
            '辽宁省': ' Liaoning',
            '吉林省': 'Jilin',
            '黑龙江省': 'Heilongjiang',
            '江苏省': 'Jiangsu',
            '浙江省': 'Zhejiang',
            '江西省': 'Jiangxi',
            '福建省': 'Fujian',
            '广东省': 'Guangdong',
            '海南省': 'Hainan',
            '台湾省': 'Taiwan',
            '澳门': 'Macao',
            '香港特别行政区': 'Hong Kong',
            '天津': 'Tianjin',
            '北京': 'Beijing',
            '南海诸岛': 'South China Sea Islands'
          }
        },
        dataset: {
          source: dataValue
        },
        visualMap: {
          min: minFreq,
          max: maxFreq,
          dimension: 4,
          precision: 2,
          orient: 'vertical',
          left: 10,
          top: 'bottom',
          text: [this.visualText, ''],
          calculable: true,
          inRange: {
            color: [
              '#313695',
              '#4575b4',
              '#74add1',
              '#abd9e9',
              '#e0f3f8',
              '#ffffbf',
              '#fee090',
              '#fdae61',
              '#f46d43',
              '#d73027',
              '#a50026'
            ]
          }
        },
        series: [
          {
            type: 'scatter',
            name: 'map data',
            coordinateSystem: 'geo',
            large: true,
            // hoverSymbolSize: 10,
            symbolSize: function(val) {
              return Math.log(val[3] + 1) * 5
            },
            tooltip: {
              formatter(value) {
                return '<span style="font-size:18px;font-weight:700">' + value.data[2] + '</span>' + '<br/>' +
                      '<table>' +
                        '<tr>' + '<td>' + 'Frequency: ' + '</td>' + '<td style="text-align:right">' + value.data[4] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Sample Size: ' + '</td>' + '<td style="text-align:right">' + value.data[3] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Reference: ' + '</td>' + '<td style="text-align:right">' + value.data[5] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Region: ' + '</td>' + '<td style="text-align:right">' + value.data[6] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Country: ' + '</td>' + '<td style="text-align:right">' + value.data[7] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Data Type: ' + '</td>' + '<td style="text-align:right">' + value.data[8] + '</td>' + '<tr/>' +
                        '<tr>' + '<td>' + 'Data Source: ' + '</td>' + '<td style="text-align:right">' + value.data[9] + '</td>' + '<tr/>' +
                      '</table>'
              },
              show: true
            },
            label: {
              formatter: '{b}',
              position: 'right',
              show: false
            },
            itemStyle: {
              opacity: 1,
              // borderWidth: 1,
              // borderColor: '#fff',
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowOffsetY: 0,
              shadowColor: 'rgba(0,0,0,0.3)'
            },
            emphasis: {
              label: {
                show: false
              },
              disabled: true
            }
          }
        ]
      }
      if (this.mapType === 'world') {
        option.geo.itemStyle.borderColor = 'rgb(219,209,197)'
        option.geo.emphasis.itemStyle.borderColor = 'rgb(219,209,197)'
        option.geo.emphasis.itemStyle.areaColor = 'rgb(219,209,197)'
      }
      chart.setOption(option)
    }
  }
}
</script>
<style scoped>
.map-container {
position: relative;
padding: 0;
display: flex;
justify-content: space-around;
text-align: left;
}

</style>
