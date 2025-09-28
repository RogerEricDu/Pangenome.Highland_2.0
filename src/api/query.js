import request from '@/utils/request'

export function gtContigList(data) {
  return request({
    url: '/gene_list/gene',
    method: 'post',
    data
  });
}
// gene 精准查询
export function getGeneListNew(data) {
  return request({
    url: '/gene-details/criteria',
    method: 'post',
    data
  });
}
// snp 精准查询
export function getSNVListNew(data) {
  return request({
    url: '/snv/select',
    method: 'post',
    data
  });
}
// 全面 annotation 精准查询
export function getGeneAnnotationNew(data) {
  return request({
    url: '/annotation/gene',
    method: 'post',
    data
  });
}
// 全面 annotation 精准查询
export function getpaperListNew(data) {
  return request({
    url: '/paper/select',
    method: 'post',
    data
  });
}
// deepseekByGene
export function getDeepseekByGene(data) {
  return request({
    url: '/deepseek/gene',
    method: 'post',
    data,
    headers:{'content-type':'application/x-www-form-urlencoded;charset=UTF-8'
  }
  });
}
// deepseekByInfo
export function getDeepseekByInfo(data) {
  return request({
    url: '/deepseek/info',
    method: 'post',
    data,
    headers:{'content-type':'application/x-www-form-urlencoded;charset=UTF-8'
    }
  });
}
// gene 模糊查询
export function gtGeneListAnnotationNew(data) {
  return request({
    url: '/gene-details/annotation',
    method: 'post',
    data
  });
}
//本地自己开发的后端
export function getContigList(data) {
  return request({
    url: '/search/contig',
    method: 'post',
    data
  });
}
export function getContigListNew(data) {
  return request({
    url: '/contigs/criteria',
    method: 'post',
    data
  });
}

export function getSVListNew(data) {
  return request({
    url: '/sv/select',
    method: 'post',
    data
  });
}
export function fetchGeneDetail(query) {
  return request({
    url: '/gene_list/geneDetail',
    method: 'get',
    params: query
  })
}
// export function getCode(data) {
//   return request({
//     url: '/user/sendVerificationCode',
//     method: 'post',
//     data
//   });
// }
export function fetchDetail(query) {
  return request({
    url: '/alleles/detail',
    method: 'get',
    params: query
  })
}

export function fetchCitations(query) {
  return request({
    url: '/alleles/citations',
    method: 'get',
    params: query
  })
}

export function fetchWorldMapData(query) {
  return request({
    url: '/alleles/wmap',
    method: 'get',
    params: query
  })
}

export function fetchChinaMapData(query) {
  return request({
    url: '/alleles/cmap',
    method: 'get',
    params: query
  })
}

export function fetchRegionalData(query) {
  return request({
    url: '/alleles/regional',
    method: 'get',
    params: query
  })
}

export function fetchAlleleTreeNode(query) {
  return request({
    url: '/alleles/node',
    method: 'get',
    params: query
  })
}
