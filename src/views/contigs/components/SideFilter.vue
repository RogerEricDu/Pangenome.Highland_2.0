<template>
  <div style="display:flex">
    <el-menu class="el-menu-vertical-demo" :collapse="isCollapse">
      <el-menu-item disabled>
        <div style="min-height:613px">
          <h3 slot="title">
            Filter Options
            <i class="el-icon-question question" @click="handleHelp"/>
          </h3>
          <el-collapse slot="title" v-model="activeNames">
            <el-collapse-item title="Position Selection" name="1">
              <div class="select-container">
                <span class="label">Chromosome</span>
                <p>
                  <el-select size="mini" v-model="ruleInputs.chr" clearable placeholder="Select Chromosome"
                             style="width: 180px;">
                    <el-option v-for="item1 in chrOptionsNew" :key="item1.valueChr" :label="item1.label"
                               :value="item1.valueChr"/>
                  </el-select>
                </p>
                <!--                eorINumberSort: '0',//0：不排序，1：有大到小排序，2：由小到大排序-->
              </div>
              <span class="label">Location Range</span>
              <el-form ref="ruleInputs" :model="ruleInputs">
                <div>
                  <el-col :span="11">
                    <el-form-item prop="calcStart">
                      <el-input v-model="ruleInputs.calcStart" size="mini" placeholder="Start"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="2">
                    <span style="color:#606266;margin-left:6px">_</span>
                  </el-col>
                  <el-col :span="11">
                    <el-form-item prop="calcEnd">
                      <el-input v-model="ruleInputs.calcEnd" size="mini" placeholder="End"/>
                    </el-form-item>
                  </el-col>
                </div>
              </el-form>
            </el-collapse-item>
            <el-collapse-item title="Sample Selection" name="2">
              <div class="select-container">
                <span class="label">Population</span>
                <el-select size="mini" v-model="ruleInputs.population" clearable placeholder="Select Population"
                           style="width: 160px;">
                  <el-option v-for="item1 in populationOptions" :key="item1.valueChr" :label="item1.label"
                             :value="item1.valueChr"/>
                </el-select>
                <!--                <remote-search ref="population" :initial-value="ruleInputs.population" aqvalue="population"-->
                <!--                               colkey="population"-->
                <!--                               @remote-search="handleRemote"/>-->
              </div>
              <span class="label">Altitude Range</span>

              <el-form ref="ruleInputs" :model="ruleInputs">
                <div>
                  <el-col :span="11">
                    <el-form-item prop="altitudeLow">
                      <el-input v-model="ruleInputs.altitudeLow" size="mini" placeholder="Altitude"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="2">
                    <span style="color:#606266;margin-left:6px">_</span>
                  </el-col>
                  <el-col :span="11">
                    <el-form-item prop="altitudeHigh">
                      <el-input v-model="ruleInputs.altitudeHigh" size="mini" placeholder="Altitude"/>
                    </el-form-item>
                  </el-col>
                </div>
              </el-form>
            </el-collapse-item>
            <el-collapse-item title="Related" name="3">
              <span class="label">Gene(s)</span>
              <el-input size="mini" placeholder="Use , to interval gene" v-model="ruleInputs.gene"
                        style="width: 150px;margin-left: 0;margin-right: 10px">
              </el-input>
            </el-collapse-item>
            <!--            <el-collapse-item title="Others" name="4">-->
            <!--              &lt;!&ndash; frequency &ndash;&gt;-->
            <!--              <div class="slider-container">-->
            <!--                <span class="label">Frequency</span>-->
            <!--                <el-slider-->
            <!--                    v-model="ruleInputs.frequency"-->
            <!--                    range-->
            <!--                    :format-tooltip="formatTooltip"-->
            <!--                    size="mini"-->
            <!--                    style="margin-left:10px"-->
            <!--                />-->
            <!--              </div>-->
            <!--            </el-collapse-item>-->
          </el-collapse>
        </div>
        <el-button style="font-weight:650;font-size:0.7rem;letter-spacing:1px;margin-top:20px;margin-left:20px"
                   type="warning" @click="handleClear">CLEAR
        </el-button>
        <el-button style="font-weight:650;font-size:0.7rem;letter-spacing:1px;margin-top:20px" type="primary"
                   @click="handleSearch">SEARCH
        </el-button>
      </el-menu-item>
    </el-menu>
    <div>
    </div>
  </div>
</template>

<script>
import {chrOptions, chrOptionsNew, populationOptions} from "@/utils/geneConstant";

export default {
  name: 'SideFilter',
  components: {
    // eslint-disable-next-line vue/no-unused-components
    chrOptions, populationOptions, chrOptionsNew
  },
  data() {
    // const validateStartAllele = (rule, value, callback) => {
    //   const startAllele = value.trim()
    //   if (startAllele === '') callback()
    //   const {isValid, locus} = validAllele(startAllele)
    //   const endAllele = this.ruleInputs.calcEnd.trim()
    //   if (isValid) {
    //     if (endAllele) {
    //       if (locus !== validAllele(endAllele).locus) {
    //         callback(new Error('Invalid loci'))
    //       }
    //       if (!cmpAllele(startAllele, endAllele)) {
    //         callback(new Error('Invalid range'))
    //       }
    //     }
    //   } else {
    //     callback(new Error('Input valid allele name'))
    //   }
    //   callback()
    // }
    // const validateEndAllele = (rule, value, callback) => {
    //   const endAllele = value.trim()
    //   if (endAllele === '') callback()
    //   const {isValid, locus} = validAllele(endAllele)
    //   const startAllele = this.ruleInputs.calcStart.trim()
    //   if (isValid) {
    //     // callback()
    //     if (startAllele) {
    //       if (locus !== validAllele(startAllele).locus) {
    //         callback(new Error('Invalid locus'))
    //       }
    //       if (!cmpAllele(startAllele, endAllele)) {
    //         callback(new Error('Invalid range'))
    //       }
    //     }
    //     if (this.aq.locus.length !== 0 && this.aq.locus.indexOf(locus) === -1) {
    //       callback(new Error('Invalid locus'))
    //     }
    //   } else {
    //     callback(new Error('Input valid allele name'))
    //   }
    //   callback()
    // }
    return {
      // select框的选项
      isCollapse: false,
      activeNames: ['1', '2', '3'],
      chrOptions,
      chrOptionsNew,
      populationOptions,
      aq: {
        // calc_start: "",
        // calc_end: "",
        gene: "",
        chr: "",
        // page:1,
        // size:10,
        // orderColumn: "",
        // isAsc: "",
        calcStart: "",
        calcEnd: "",
        population: "",
        annotation: "",
        altitudeHigh: "",
        altitudeLow: "",

        category: "",
        eorINumberSort: 0,
      },
      ruleInputs: {
        chr: '',
        calcStart: '',
        calcEnd: '',
        gene: '',
        population: '',
        eorINumberSort: '0',//0：不排序，1：有大到小排序，2：由小到大排序
        annotation: '',
        altitudeHigh: "",
        altitudeLow: "",
        category: ''
      },
      aqHome: {
        valueChr: '',
        inputStart: '',
        inputEnd: '',
        inputGene: ''
      },

      // 翻页组件相关参数
      paginationParams: {
        total: 0,
        page: 1,
        size: 20,
        // sort: '+allele'
      },
      defaultPaginationParams: {
        total: 0,
        page: 1,
        size: 20,
        // sort: '+allele'
      },

    }
  },
  activated() {
    const {allele, population, resolution, locus} = this.$route.params
    if (allele) {
      this.aq.allele.start = this.ruleInputs.start = allele
      this.aq.allele.end = this.ruleInputs.end = allele
      this.aq.resolution = resolution.split(';').map((r) => {
        return parseInt(r)
      })
      this.aq.locus.push(locus)
    } else {
      this.aq.allele.start = this.ruleInputs.start = ''
      this.aq.allele.end = this.ruleInputs.end = ''
      this.aq.resolution = []
      this.aq.locus = []
    }
    this.aq.population = population
  },
  methods: {
    handleHelp() {
      this.$router.push({
        path: `/help`
      })
    },
    handleRemote(params) {
      this.aq[params.aqvalue] = params.value
    },
    toDefaultForm() {
      this.ruleInputs.calcStart = ''
      this.ruleInputs.calcEnd = ''
      this.ruleInputs.chr = ''
      this.ruleInputs.gene = ''
      this.ruleInputs.population = ''
      this.ruleInputs.eorINumberSort = '0'
      this.ruleInputs.annotation = ''
      this.ruleInputs.altitudeHigh = ''
      this.ruleInputs.altitudeLow = ''


      this.ruleInputs.gene = ''
      this.ruleInputs.category = ''

    },
    formatTooltip(val) {
      return val / 100
    },
    handleClick() {
      this.isCollapse = !this.isCollapse
    },
    handleSearch() {
      // 提交之前先检查用户输入的allele范围是否合法
      this.$refs.ruleInputs.validate((valid) => {
        if (!valid) {
          console.log('invalid allele input')
          return false
        }
        this.aq.chr = this.ruleInputs.chr
        this.aq.population = this.ruleInputs.population
        this.aq.annotation = this.ruleInputs.annotation
        this.aq.altitudeLow = this.ruleInputs.altitudeLow
        this.aq.altitudeHigh = this.ruleInputs.altitudeHigh


        this.aq.gene = this.ruleInputs.gene
        this.aq.calcStart = this.ruleInputs.calcStart
        this.aq.calcEnd = this.ruleInputs.calcEnd
        this.aq.eorINumberSort = this.ruleInputs.eorINumberSort
        this.aq.category = this.ruleInputs.category
        // 将处理好的搜索参数传递到兄弟组件AlleleList
        console.log('-----before---SideFilter Contigs query is ', this.aq)
        this.$bus.$emit('searchContigsList', {data: this.aq})
      })
    },
    handleClear() {
      this.toDefaultForm()
      this.handleSearch()
      this.$refs.population.handleClear()
      this.$refs.province.handleClear()
      this.$refs.country.handleClear()
    }
  }
}
</script>

<style scoped lang="scss">
.question {
  cursor: pointer;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 280px;
  height: calc(100vh - 56px);
}

.el-menu-vertical-demo {
  overflow-y: scroll;
  overflow-x: hidden;
}

.el-menu--collapse {
  width: 0px !important;
}

.el-menu-item.is-active {
  color: #303133;
  background: none;
}

.el-menu-item {
  font-size: 1rem;
  line-height: 1.5rem;
  margin: 1rem 0;
}

.el-menu-item > p {
  font-size: 1rem;
  font-weight: 580;
  margin: 0.2rem;
}

.el-menu-item:hover {
  cursor: auto;
}

.el-menu-item.is-disabled {
  opacity: 1;
}

.little-btn {
  position: absolute;
  text-align: center;
  font-size: 24px;
  width: 48px;
  height: 48px;
  border-radius: 0 6px 6px 0 !important;
  pointer-events: auto;
  cursor: pointer;
  color: #fff;
  line-height: 48px;
  top: 130px;
  background-color: rgb(24, 144, 255);
  z-index: 1400;
}

.label {
  margin-right: 5px;
  font-weight: 580;
  color: #606266;
}

.slider-container {
  width: 80%;

}

.select-container {
  width: 40%;
  line-height: 2.5rem;
}

.filter-label {
  font-weight: 560;
  margin-right: 10px;
}
</style>
