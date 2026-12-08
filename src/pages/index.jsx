import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const sections = [
 ['01','Résumé','The systems I’ve built, the teams I’ve worked with, and what I can bring to the next role.','/resume/'],
 ['02','How I Think','我怎么看 AI 时代的软件工程：理解业务、建模，以及为失败场景做设计。','/how-i-think/'],
 ['03','Journey','从前端开发到企业全栈和 AI 应用，记下我做软件一路学到的事。','/journey/'],
];

export default function Home() {
 return <Layout title="Senior Full-Stack Engineer" description="Chengjin Liu’s résumé, engineering principles, and career journey.">
  <main className="shell">
   <section className="intro">
    <p className="overline">TIANJIN, CHINA · SOFTWARE ENGINEERING</p>
    <h1>Chengjin Liu <span lang="zh-CN">刘程锦</span></h1>
    <p className="lead">Senior full-stack engineer building enterprise software and AI-assisted workflows.</p>
    <p className="intro-detail">I work across React, TypeScript, and NestJS. I’m especially interested in how business software handles permissions, interruptions, and recovery.</p>
    <Link className="primary" to="/resume/">View résumé <span aria-hidden="true">↗</span></Link>
   </section>
   <nav aria-label="Explore this site" className="section-list">
    {sections.map(([n,name,desc,to])=><Link className="section-row" to={to} key={n}>
      <span className="overline section-number">{n}</span><span><strong>{name}</strong><small>{desc}</small></span><span className="arrow" aria-hidden="true">↗</span>
    </Link>)}
   </nav>
  </main>
 </Layout>
}
