<template>
  <div id="chart-one" ref="chart"></div>
</template>

<script>
let Echarts = require('echarts/lib/echarts')
// 按需引入对应的模块
require('echarts/lib/chart/bar')
export default {
  data() {
    return {
      chart: null
    }
  },
// 挂在Echarts实例的dom节点
  mounted() {
    // 调用方法绘制图表
    this.initChart()
    // 自适应窗口大小
    window.addEventListener('resize', () => {
      this.chart.resize()
    })
  },
  methods: {
    initChart() {
      // 初始化Echarts实例
      // 使用id的方式绑定容器时使用
      this.chart = Echarts.init(document.getElementById('chart-one'))
      // 使用ref绑定图表放置的容器时使用
      // this.chart = Echarts.init(this.$refs.chart)
      // 绘制图表
      let option = {
        // title: {
        //   text: "1500",
        //   top: "center",
        //   // left: "24%",
        //   textAlign: "center",
        //   textStyle: {
        //     rich: {
        //       value: {
        //         fontSize: 30,
        //         fontWeight: "600"
        //       }
        //     }
        //   }
        // },
        // backgroundColor: '#f5f8fc',
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '3%',
          left: 'center'
        },
        series: [
          {
            itemStyle: {
              normal: {
                color: function (colors) {
                  var colorList = [

                    // '#cb4749',
                    // '#16325B',
                    '#5470c6',
                    // '#A8D8EA',
                    // '#265073',

                    // '#7695FF',
                    '#9DBDFF',
                    // '#dc3545',
                    // '#e8701a',
                    '#ff7300',
                    '#fdb507',

                    // '#FF9874',
                    // '#f69242',


                    // '#5db3fa',
                    // '#9cc9f6',
                    // '#fdd4c0',
                    // '#d2bc29',

                    '#fcde21',
                    '#ffef8e',




                    //
                    // '#7469B6',
                    // '#AD88C6',
                    // '#E1AFD1',
                    // '#FFE6E6',
                    // '#40513B',
                    '#609966',
                    '#91cd77',
                    '#227B94',
                    '#78B7D0',

                    // '#FFDC7F',
                    //
                    // '#FCBAD3',
                    // '#EDF1D6',
                    // '#9DC08B',
                    // '#95E1D3',
                    //
                    //
                    // '#624E88',


                    // '#E6D9A2',
                    // '#FFFFD2',
                    // '#EAFFD0',

                  ];
                  return colorList[colors.dataIndex];
                }
              },
            },

            // 空心饼图的圆心直径
            // 小圆心直径，外圆心直径
            // radius: [20, 250],

            // 正常饼图的圆心直径
            radius: '50%',

            center: ['50%', '50%'],
            // 使用往外延展的长度代表数量还是饼图的角度大小代表数量，注释掉就是大小，注释打开就是往外延展的长度
            // roseType: 'area',

            // 玫瑰饼图的样式，最外面是不是圆乎乎的，那个弧度的大小
            // itemStyle: {
            //   borderRadius: 8
            // },

            name: 'Size of Samples',
            type: 'pie',
            // radius: ['40%', '70%'],
            // avoidLabelOverlap: false,

            // 是不是有标签，注释掉就是有，打开就是没有标签
            // label: {
            // show: false,
            // show: true,
            // fontSize: 40,
            // fontWeight: 'bold',
            // position: 'center'
            // },
            label: {
              alignTo: 'edge',
              formatter: '{name|{b}} {value|{c}}',
              minMargin: 12,
              edgeDistance: 100,
              lineHeight: 18,
              rich: {
                name: {
                  fontSize: 14,
                  color: '#4760af'
                },
                value: {
                  fontSize: 18,
                  color: '#6e9cfa'
                }
              }
            },
            //鼠标浮动的时候展示的这个区域的名字是不是有，以及大小，注释掉就没了
            emphasis: {
              label: {
                show: true,
                fontSize: 40,
                fontWeight: 'bold'
              }
            },
            // 是不是有伸出来的那条线
            // labelLine: {
            //   show: false
            // },
            data: [

              //  20240910更新
              {value: 1261, name: 'Tibetan'},
              {value: 54, name: 'Deng'},
              {value: 49, name: 'Balti'},
              {value: 38, name: 'Lhoba'},
              {value: 20, name: 'Gongbo'},
              {value: 6, name: 'Monba'},
              {value: 5, name: 'Sherpa'},
              {value: 46, name: 'Tajik'},
              {value: 8, name: 'Wakhi'},
              {value: 20, name: 'Kashmiri'},

            ]
          }
        ]
      };
      this.chart.setOption(option)
    }
  }
}


</script>


<style>

#chart-one {
  width: 780px;
  height: 600px;
}


</style>
