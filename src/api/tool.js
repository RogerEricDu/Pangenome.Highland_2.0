import request from '@/utils/request'

export function fetchImputation(query) {
  return request({
    url: '/tool/imputation',
    method: 'get',
    params: query
  })
}

export function fetchComparison(query) {
  return request({
    url: '/tool/comparison',
    method: 'get',
    params: query
  })
}
