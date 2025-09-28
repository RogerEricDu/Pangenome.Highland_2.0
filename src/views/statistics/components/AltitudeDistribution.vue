<template>
  <div id="mapContainer"/>
</template>

<script>
import * as echarts from 'echarts'
import '@/assets/map/world'
import axios from 'axios'

export default {
  name: 'SampleDistribution',
  props: {
    mapData: {
      required: true,
      type: Array
    }
  },
  data() {
    return {
      // mapData: [
      //   { name: 'China', value: 4822023 },
      //   { name: 'United States', value: 731449 }
      // ]
    }
  },
  mounted() {
    const chart = echarts.init(document.getElementById('mapContainer'), null, {
      width: 889,
      height: 520
    })
    axios.get('map/world6.json')
        .then(response => {
          echarts.registerMap('world', response.data, {})
          const max = Math.max(...this.mapData.map(item => item.value))
          const min = Math.min(...this.mapData.map(item => item.value))
          const option = {
            // backgroundColor: '#f5f8fc',

            tooltip: {
              trigger: 'item',
              showDelay: 0,
              transitionDuration: 0.5,
              // formatter:'{b}<br/>{c} meters<br/>',
              formatter: function (params) {
                let res = params.name + '<br/>';
                //每个series
                for (let j = 0; j < option.series[0].data.length; j++) {
                  //series中dataList中的每个data
                  if (option.series[0].data[j].name === params.name) {
                    res += 'Altitude : ' + option.series[0].data[j].value + ' meters </br>';
                    res += 'Number of Samples : ' + option.series[0].data[j].number;
                  }

                }

                return res;
              },
              backgroundColor: 'rgba(9,9,9,0.75)',
              textStyle : {
                color: '#fff',
              },

            },
            //数量变色器的参数
            visualMap: [
              {
                // show: false,
                name: 'Altitude',
                left: 'left',
                min: min,
                max: max,
                dimension: 0,
                seriesIndex: 0,
                inRange: {
                  // color: ['#d2ee6f', '#e35c07', '#7a0202']
                  // color: ['lightskyblue', 'yellow', 'orangered']
                  //     color: ['yellow', 'orange', 'red']
                  color: [
                    // '#313695',
                    // '#4575b4',
                    // '#74add1',
                    // '#abd9e9',
                    // '#e0f3f8',
                    '#ffffbf',
                    '#fee090',
                    '#fdae61',
                    '#f46d43',
                    '#d73027',
                    '#a50026'
                  ]
                  // color: ['#78886d', '#aba780', '#cba794', '#856355']

                  // color: ['#60804a', '#918a49', '#c99f5f', '#ffff00']
                },
                text: ['High', 'Low'],
                calculable: true,
              },
              // {
              //   name: 'Altitude',
              //   left: 'left',
              //   min: min,
              //   max: max,
              //   dimension: 0,
              //   seriesIndex: 1,
              //   inRange: {
              //     color: ['yellow', 'orange', 'red']
              //     // color: ['lightskyblue', 'yellow', 'orangered']
              //
              //     // color: ['#78886d', '#aba780', '#cba794', '#856355']
              //
              //     // color: ['#60804a', '#918a49', '#c99f5f', '#ffff00']
              //   },
              //   text: ['High', 'Low'],
              //   calculable: true
              // }
            ],
            series:
                [
                  {
                    name: 'Altitude',
                    type: 'map',
                    roam: false,
                    map: 'world',

                    // map: 'xizang',
                    //放大倍数
                    zoom: 3.0,
                    x: 555,
                    y: 230,
                    // dimension: 0,

                    //浮动的label标签设置
                    emphasis: {

                      label: {
                        show: true,
                        color: '#000'
                      },
                      itemStyle: {
                        //鼠标浮动上去的背景色
                        areaColor: 'rgb(104,134,192)',

                        borderColor: '#fff',
                        shadowColor: 'rgba(0, 0, 0, 0.1)',
                      }
                    },
                    data: this.mapData

                    // data: [{
                    //   'name': 'Sichuan',
                    //   'value': "2570",
                    //   'number': "2570",
                    // }],
                  },

                  // {
                  //   name: "Number of samples",   // 数据名称
                  //   type: 'map',
                  //   // roam: true,
                  //   map: 'world',
                  //   visualMap: false,
                  //
                  //   // data: this.mapData,   //绑定数据
                  //   data: [{
                  //     'name': 'Sichuan',
                  //     'Altitude': "2570",
                  //     'Number of samples': "2570",
                  //
                  //   }],
                  //   // nameMap: nameComparison,
                  //   // symbolSize: 12,
                  // }
                ],


            //     [
            //   {
            //     name: 'Altitude',
            //     type: 'map',
            //     roam: true,
            //     map: 'world',
            //     // map: 'xizang',
            //     //放大倍数
            //     zoom: 3.5,
            //     x: 755,
            //     y: 330,
            //
            //     //浮动的label标签设置
            //     emphasis: {
            //       label: {
            //         show: true,
            //         color: '#000'
            //       },
            //       itemStyle: {
            //         areaColor: 'rgb(104,134,192)',
            //         borderColor: '#fff',
            //         shadowColor: 'rgba(0, 0, 0, 0.1)'
            //       }
            //     },
            //     data: this.mapData
            //     //
            //     // data: [    {
            //     //   'name': 'Sichuan',
            //     //   'value': 2570,
            //     // }]
            //   }
            // ],


            // 自定义名称映射
            nameMap: {
              '阿里地区': 'Ngari Prefecture',
              '那曲市': 'Nagqu',
              '日喀则市': 'Shigatse',
              '山南市': 'Shannan',
              '拉萨市': 'Lhasa',
              '昌都市': 'Chamdo',
              '林芝市': 'Nyingchi'
            }
          }
          chart.setOption(option)
        })
        .catch(error => {
          console.log(error)
        })
  },
  methods: {
    // eslint-disable-next-line no-unused-vars
    initMap(chart) {
    }
  }
}
</script>

<style>

</style>
