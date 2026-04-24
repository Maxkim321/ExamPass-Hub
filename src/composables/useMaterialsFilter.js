
import { ref, computed } from 'vue'

export function useMaterialsFilter() {
  const searchQuery = ref('')
  const filterSchool = ref('')
  const filterMajor = ref('')
  const filterGrade = ref('')
  const filterSubject = ref('')
  const showFilters = ref(false)
  const currentPage = ref(1)
  const pageSize = ref(6)

  const schoolOptions = [
    { value: '', label: '全部学校' },
    { value: 'tsinghua', label: '清华大学' },
    { value: 'pku', label: '北京大学' },
    { value: 'zju', label: '浙江大学' },
    { value: 'fudan', label: '复旦大学' },
    { value: 'sjtu', label: '上海交通大学' },
    { value: 'njxu', label: '南京大学' }
  ]

  const majorOptions = [
    { value: '', label: '全部专业' },
    { value: 'cs', label: '计算机科学与技术' },
    { value: 'se', label: '软件工程' },
    { value: 'ee', label: '电子信息' },
    { value: 'me', label: '机械工程' },
    { value: 'econ', label: '经济学' },
    { value: 'math', label: '数学与应用数学' }
  ]

  const gradeOptions = [
    { value: '', label: '全部年级' },
    { value: '1', label: '大一' },
    { value: '2', label: '大二' },
    { value: '3', label: '大三' },
    { value: '4', label: '大四' },
    { value: 'g1', label: '研一' },
    { value: 'g2', label: '研二' }
  ]

  const subjectOptions = [
    { value: '', label: '全部科目' },
    { value: 'math1', label: '高等数学' },
    { value: 'math2', label: '线性代数' },
    { value: 'math3', label: '概率论与数理统计' },
    { value: 'english', label: '大学英语' },
    { value: 'ds', label: '数据结构' },
    { value: 'os', label: '操作系统' },
    { value: 'network', label: '计算机网络' }
  ]

  const hasActiveFilters = computed(() => {
    return filterSchool.value || filterMajor.value || filterGrade.value || filterSubject.value
  })

  const getQueryParams = () => {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value
    }

    if (searchQuery.value) params.search = searchQuery.value
    if (filterSchool.value) params.school = filterSchool.value
    if (filterMajor.value) params.major = filterMajor.value
    if (filterGrade.value) params.grade = filterGrade.value
    if (filterSubject.value) params.subject = filterSubject.value

    return params
  }

  const resetFilters = () => {
    filterSchool.value = ''
    filterMajor.value = ''
    filterGrade.value = ''
    filterSubject.value = ''
  }

  const clearSearch = () => {
    searchQuery.value = ''
  }

  const resetPagination = () => {
    currentPage.value = 1
  }

  const goToPage = (page) => {
    currentPage.value = page
  }

  return {
    searchQuery,
    filterSchool,
    filterMajor,
    filterGrade,
    filterSubject,
    showFilters,
    currentPage,
    pageSize,
    schoolOptions,
    majorOptions,
    gradeOptions,
    subjectOptions,
    hasActiveFilters,
    getQueryParams,
    resetFilters,
    clearSearch,
    resetPagination,
    goToPage
  }
}

export default useMaterialsFilter
