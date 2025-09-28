<template>
  <div id="ap">
    <j-browse :assemblies="assemblies1" :tracks="tracks1" />
  </div>
</template>

<script>
import assemblies from '@/assemblies'
import tracks from '@/tracks'
import JBrowse from './components/JBrowse'

export default {
  data() {
    return {
      assemblies1:assemblies,
      tracks1: tracks,
    }
  },
  components: {
    JBrowse
  }
}
</script>

<style>
#ap {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 50px;
  margin-bottom: 100px;

}
</style>
