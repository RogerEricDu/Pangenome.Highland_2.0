import request from '@/utils/request'

export function fetchPopList(query) {
  return request({
    url: '/pop/list',
    method: 'get',
    params: query
  })
}

export function fetchPopDetail(query) {
  return request({
    url: '/pop/detail',
    method: 'get',
    params: query
  })
}

export function fetchPopSources(query) {
  return request({
    url: '/pop/sources',
    method: 'get',
    params: query
  })
}

export function fetchAFAcrossDS(query) {
  return request({
    url: '/pop/afacrossds',
    method: 'get',
    params: query
  })
}

export function fetchHaplotype(query) {
  return request({
    url: '/pop/hap',
    method: 'get',
    params: query
  })
}

export function fetchOptions(query) {
  return request({
    url: '/pop/options',
    method: 'get',
    params: query
  })
}
