import request from '@/utils/request'

export function deleteFile(data) {
  return request({
    url: '/file/del',
    method: 'post',
    data
  })
}
