import XLSX from 'xlsx'

export function exportArrayToExcel(data, header, filename = 'pangenomeHighland_contig_list_') {
  const arrayOfArrays = []
  if (header.length !== 0) arrayOfArrays.push(header)
  data.forEach((item) => {
    arrayOfArrays.push(Object.values(item))
  })
  const ws = XLSX.utils.aoa_to_sheet(arrayOfArrays)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')
  XLSX.writeFile(wb, filename + '.xlsx')
}
