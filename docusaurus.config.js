const config = {
  title: 'Chengjin Liu',
  tagline: 'Senior Full-Stack Engineer',
  url: 'https://badlym.github.io',
  baseUrl: '/personal-site/',
  organizationName: 'badlym',
  projectName: 'personal-site',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale:'en',locales:['en']},
  presets: [['classic', {docs:false, blog:false, theme:{customCss:'./src/css/custom.css'}}]],
  themeConfig: {
    colorMode: {defaultMode:'light',disableSwitch:true,respectPrefersColorScheme:false},
    navbar: {title:'Chengjin Liu', items:[
      {to:'/resume/', label:'Résumé',position:'right'},
      {to:'/how-i-think/',label:'How I Think',position:'right'},
      {to:'/journey/',label:'Journey',position:'right'},
    ]},
    footer: {copyright:'Chengjin Liu · Software engineer'},
  },
};
export default config;
