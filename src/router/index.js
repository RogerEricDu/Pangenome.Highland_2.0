import VueRouter from 'vue-router'

const router = new VueRouter({
    // mode: 'history', // 路由history模式，地址栏不会出现丑丑的 #
    routes:
        [
            {
                path: '/',
                component: () => import('@/views/home/index1'),
                meta: {title: 'Home'}
            },
            {
                name: 'toHome',
                path: '/home',
                component: () => import('@/views/home/index1'),
                meta: {title: 'Home'}
            },
            {
                name: 'toSearch',
                path: '/contigs',
                component: () => import('@/views/contigs/index'),
                meta: {title: 'Contigs'}
            },
            {
                name: 'toGenes',
                path: '/genes',
                component: () => import('@/views/genes/index'),
                meta: {title: 'Genes'}
            }, 
            {
                name: 'toSV',
                path: '/sv',
                component: () => import('@/views/sv/index'),
                meta: {title: 'SV'}
            },
/*             {
                name: 'toSVCHM13',
                path: '/svCHM13',
                component: () => import('@/views/sv/CHM13index'),
                meta: {title: 'SVCHM13'}
            }, */
            {
                path: '/statistics',
                component: () => import('@/views/statistics/index'),
                meta: {title: 'Statistics'}
            },
            {
                path: '/userGuide',
                component: () => import('@/views/userGuide/index3'),
                meta: {title: 'User Guide'}
            },

            {
                path: '/about',
                component: () => import('@/views/about/index'),
                meta: {title: 'About'}
            },
            {
                name: 'browse',
                path: '/browse',
                component: () => import('@/views/jbrowse/index'),
                meta: {title: 'browse'}
            },
            {
                name: 'population',
                path: '/population',
                component: () => import('@/views/population/index'),
                meta: {title: 'population'}
            },

            {
                name: 'blast',
                path: '/blast',
                component: () => import('@/views/blast/index'),
                meta: {title: 'blast'}
            },
            {
                path: '/graph',
                component: () => import('@/views/graph/panGraph'),
                meta: {title: 'Graph'}
            },
            {
                path: '/data',
                component: () => import('@/views/data/index'),
                meta: {title: 'Data'}
            },
            {
                name: 'toGeneAnnotation',
                path: '/geneAnnotation',
                component: () => import('@/views/genes/geneAnnotation'),
                meta: {title: 'geneAnnotation'}
            },
            {
                name: 'toSnpNew',
                path: '/snpNew',
                component: () => import('@/views/snp/snpSearch'),
                meta: {title: 'snpNew'}
            },
/*             {
                name: 'toSnpCHM13',
                path: '/snpCHM13',
                component: () => import('@/views/snp/snpCHM13Search'),
                meta: {title: 'snpCHM13'}
            }, */
            {
                name: 'toPaperNew',
                path: '/paper',
                component: () => import('@/views/paper/index'),
                meta: {title: 'paperNew'}
            },

        ]
})
// 全局后置路由守卫 用于更改页签标题
router.afterEach((to) => {
    const affix = 'PGHA'
    const title = to.meta.title
    document.title = title ? `${title} - ${affix}` : affix
})


export default router
