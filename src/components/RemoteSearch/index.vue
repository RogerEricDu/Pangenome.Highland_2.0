<template>
  <el-select
    ref="fuzzySearch"
    v-model="value"
    multiple
    filterable
    remote
    reserve-keyword
    :collapse-tags="collapse"
    :remote-method="remoteMethod"
    :loading="loading"
    :placeholder="placeholder"
    @focus="focusSelectValue"
    @remove-tag="handleRemove"
  >
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-select>
</template>

<script>
import { fetchOptions } from '@/api/population'

export default {
  props: {
    colkey: {
      required: true,
      type: String
    },
    aqvalue: {
      required: true,
      type: String
    },
    collapse: {
      required: false,
      type: Boolean,
      default: false
    },
    placeholder: {
      required: false,
      type: String,
      default: ''
    },
    initialValue: {
      required: false,
      type: Array,
      default() {
        return []
      }
    }
  },
  data() {
    return {
      options: [],
      loading: false,
      value: []
    }
  },
  watch: {
    initialValue(newValue, oldValue) {
      this.value = newValue
    }
  },
  methods: {
    async remoteMethod(keyword) {
      keyword = keyword.trim()
      if (keyword === '') {
        this.options = []
        return
      }
      this.loading = true
      const query = {
        key: this.colkey,
        keyword
      }
      await fetchOptions(query)
        .then(response => {
          this.loading = false
          this.options = response.data
        })
        .catch(error => {
          console.log(error)
        })
    },
    handleRemove() {
      this.$emit('remote-search', {
        key: this.colkey,
        value: this.value,
        aqvalue: this.aqvalue
      })
    },
    handleClear() {
      this.value = []
      this.options = []
    },
    focusSelectValue() {
      this.$refs.fuzzySearch.$refs.input.blur = () => {
        this.$emit('remote-search', {
          key: this.colkey,
          value: this.value,
          aqvalue: this.aqvalue
        })
      }
    }
  }
}
</script>
