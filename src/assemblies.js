const assemblies = [{
    name: 'PangenomeHighlandReference',
    aliases: ['hg38'],
    sequence: {
        type: 'ReferenceSequenceTrack',
        trackId: 'GRCh38-ReferenceSequenceTrack',
        adapter: {
            type: 'BgzipFastaAdapter',
            fastaLocation: {
                type: 'fileLocation',
                uri: './reference/Genome/Pangenome_10Highland_G38.fa.gz',
                locationType: 'UriLocation',
            },
            faiLocation: {
                type: 'fileLocation',
                uri: './reference/Genome/Pangenome_10Highland_G38.fa.gz.fai',
                locationType: 'UriLocation',
            },
            gziLocation: {
                type: 'fileLocation',
                uri: './reference/Genome/Pangenome_10Highland_G38.fa.gz.gzi',
                locationType: 'UriLocation',
            },
        },
        displays: [
            {
                type: 'LinearReferenceSequenceDisplay',
                displayId:
                    'GRCh38-ReferenceSequenceTrack-LinearReferenceSequenceDisplay',
                renderer: {
                    type: 'DivSequenceRenderer',
                },
            },
        ],
    },
    refNameAliases: {
        adapter: {
            type: 'RefNameAliasAdapter',
            location: {
                uri: 'https://s3.amazonaws.com/jbrowse.org/genomes/GRCh38/hg38_aliases.txt',
            },
        },
    },
}]
export default assemblies
