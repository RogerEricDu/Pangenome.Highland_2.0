<template>
  <div style="max-width: 2400px; margin: 0 auto;">
    <div class="cover-color"
         style="display:flex;
             justify-content:space-between;
             margin-bottom: 10px;
             flex-wrap: wrap;
             padding-bottom: 10px;
             margin-left: 10%;
             margin-right: 10%">
      <div style="font-size: 25px;font-weight: 600;margin-bottom: 20px">
        Pangenome.Highland Browse
      </div>
      <div style="font-size: 19px;font-weight: 500;margin-bottom: 40px;text-align: left">
        The visualization page of Pangenome.Highland Browse contains the both-end placed sequences (BEPs), the
        single-end placed sequences (SEPs), as well as the unplaced sequences (UPs) from more than 1500 highlander
        individual genomes. At the current version, we displayed 3 samples by default. The pangenome reference
        (Pangenome. Highland) was constructed by merging the human reference genome GRCh 38 and all the
        non-reference sequences (BEPs, SEPs and UPs). Additionally, the genetic map for the NCBI RefSeq Genes was
        provided at the bottom.
      </div>
      <div ref="jbrowse" style="width: 100%;min-height: 1500px"></div>
    </div>
  </div>
</template>

<script>
import '@fontsource/roboto'
import {createViewState, JBrowseApp} from '@jbrowse/react-app'
import * as ReactDOM from 'react-dom'
import React from 'react'

export default {
  components: {JBrowseApp},
  data() {
    return {
      viewState: '',
    };
  },

  props: ['assemblies', 'defaultSession', 'configuration', 'tracks', 'menus'],
  computed: {
    changeData() {
      const {assemblies, defaultSession, configuration, tracks} = this
      return {assemblies, defaultSession, configuration, tracks}
    }
  },

  mounted() {
    ReactDOM.render(
        React.createElement(JBrowseApp, {
          viewState: new createViewState({
            // rootModel
            config: {
              configuration: {
                logoPath: {
                  uri: './logo.svg'
                },
                // isAbstractMenuManager:false,
                theme: {
                  typography:
                      {
                        //组件中大部分字体的大小
                        fontSize: 13.5
                      },
                  //各种组件之间的距离，边框的宽度等等
                  spacing: 10,
                  palette: {
                    primary: {
                      main: '#5979c2',
                    },
                    secondary: {
                      main: '#20386e',
                    },
                    tertiary: {
                      main: '#8390e5',
                    },
                    quaternary: {
                      main: '#d50000',
                    },
                    bases: {
                      A: {main: '#00fc00'},
                      C: {main: '#00b1fa'},
                      G: {main: '#ffb600'},
                      T: {main: '#fa0032'},
                    },
                  },
                },
              },

              tracks: this.tracks,
              assemblies: this.assemblies,
              //没什么意义的字段
              connections: [],

              defaultSession: {
                name: 'Pangenome·Highland Session',
                views: [
                  {
                    //这个id要跟那个侧边栏对应设置，侧边栏才能同步到tracks
                    id: 'integration_test',
                    type: 'LinearGenomeView',
                    //调整放大和缩小的倍数
                    //好像是展示多长的碱基数目，可以控制页面展示的具体是哪一段位置
                    offsetPx: 60706656,
                    // offsetPx: 60706006,
                    //放大倍数，0.5不展示具体的碱基，0.05能看到具体的碱基，但是展示的区域比较小
                    bpPerPx: 0.3,
                    displayedRegions: [
                      {
                        //默认展示的参考基因组位置（染色体数）
                        //本来是1，一直展示不出来，原来是因为染色体命名规则不一样，，
                        refName: "chr13",
                        //起始和终止位置，应当包含全部的位点
                        start: 1,
                        end: 10000000000,
                        // position:18211696,
                        // chr13:18,211,696
                        reversed: false,
                        assemblyName: "PangenomeHighlandReference",
                      },
                    ],

                    tracks: [
                      {
                        type: "ReferenceSequenceTrack",
                        configuration: "GRCh38-ReferenceSequenceTrack",
                        displays: [
                          {
                            type: "LinearReferenceSequenceDisplay",
                            height: 200,
                            //导出导入文件报错是因为少设置了一个configuration，导致导出的文件不能用，现在OK啦
                            configuration: "GRCh38-ReferenceSequenceTrack-LinearReferenceSequenceDisplay",
                          },
                        ],
                      },

                      // 配置其他默认展示的样本数据信息
                      {
                        type: "AlignmentsTrack",
                        configuration: "BaltiSample001-AlignmentsTrack",
                        displays: [
                          {
                            type: "LinearAlignmentsDisplay",
                            height: 360,
                            //导出导入文件报错是因为少设置了一个configuration，导致导出的文件不能用，现在OK啦
                            configuration: "BaltiSample001-AlignmentsTrack-LinearAlignmentsDisplay",

                          },
                        ],
                      },
                      // 配置其他参考数据信息
                      {
                        type: "FeatureTrack",
                        configuration: "Annotation-FeatureTrack",
                        displays: [
                          {
                            type: "LinearBasicDisplay",
                            height: 200,
                            //导出导入文件报错是因为少设置了一个configuration，导致导出的文件不能用，现在OK啦
                            configuration: "Annotation-FeatureTrack-LinearBasicDisplay",
                          },
                        ],
                      },

                    ],
                    trackSelectorType: "hierarchical",
                    hideHeader: false,
                    hideHeaderOverview: false,
                    trackLabels: "overlapping",
                    showCenterLine: false,
                  }
                ],

                widgets: {
                  hierarchicalTrackSelector: {
                    id: "hierarchicalTrackSelector",
                    type: "HierarchicalTrackSelectorWidget",
                    filterText: "",
                    view: "integration_test",
                  }
                },
                activeWidgets: {
                  hierarchicalTrackSelector: "hierarchicalTrackSelector",
                },
              },
            }
          })
        }),
        this.$refs.jbrowse
    )
  },
}
</script>
