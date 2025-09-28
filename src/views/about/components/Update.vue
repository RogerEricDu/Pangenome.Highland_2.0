<template>
  <div class="update">
    <h2>Update</h2>
    <div class="block" style="margin-left: 5%;margin-top: 10px">

    <el-timeline>
      <el-timeline-item
          v-for="(activity, index) in activities"
          :key="index"
          :icon="activity.icon"
          :type="activity.type"
          :color="activity.color"
          :size="activity.size"
          :timestamp="activity.timestamp">
        {{ activity.content }}
      </el-timeline-item>
    </el-timeline>
  </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activities: [{
        content: 'Database update with the addition of two new populations, comprising a total of 50 samples.',
        timestamp: '2024-10-12',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-upload'
      }, {
        content: 'Enhancement of annotation functionality.',
        timestamp: '2024-08-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-marketing'
        // color: '#0bbd87'
      }, {
        content: 'Addition of the BLAST sequence comparison tool.',
        timestamp: '2024-07-12',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-upload'
      }, {
        content: 'Optimization of query functionality for improved performance.',
        timestamp: '2024-06-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-opportunity'
      }, {
        content: 'Launch of the population query module.',
        timestamp: '2024-05-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-circle-plus'
      }, {
        content: 'Integration of the pan-genome visualization tool (PanGraphViewer).',
        timestamp: '2024-03-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-tools'
      }, {
        content: 'Addition of gene and SNP search modules.',
        timestamp: '2023-12-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-circle-plus'
      }, {
        content: 'Introduction of the SV data retrieval module.',
        timestamp: '2023-11-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-circle-plus'
      }, {
        content: 'Upgrade of the linear genome visualization tool (Browser) to improve compatibility.',
        timestamp: '2023-09-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-tools'
      }, {
        content: 'Addition of the BLAST sequence comparison tool.',
        timestamp: '2023-08-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-tools'
      }, {
        content: 'Launch of the HighPan database website.',
        timestamp: '2023-06-20',
        size: 'large',
        // type: 'primary',
        icon: 'el-icon-s-flag'
      }]
    };
  }
};
</script>

<style lang="scss" scoped>
@import '@/scss/index.scss';

.card-content {
  font-size: 18px;
}

p {
  color: #606266;
}
</style>
