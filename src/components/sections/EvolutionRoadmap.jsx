'use client';

import React from 'react';
import { calm } from '@/lib/client/motion';
import { css } from '@/lib/css';
import { SiteContext, contentFor } from '@/components/site/SiteProvider';

const EV = [
    {
      a: 'AI',
      n: 'Artificial Intelligence',
      s: 'Active in Production Today',
      h: 'Now',
      m: 'A More Intelligent Tomorrow',
      p: 'Analyze, Learn, Create, Solve, Empower',
      t: 'Specialized Domain Mastery with Deterministic Guardrails',
      d: 'Systems engineered to master specific, bounded objectives with superhuman precision. From parsing complex hospital prior authorizations to sub-15ms fraud detection, AI automates high-friction enterprise operations without hallucinations.',
      b: '100x Efficiency in Discrete Bounded Operations',
      nd: [
        ['Analyze', 'Real-time telemetry ingestion and multi-factor pattern recognition.'],
        ['Learn', 'Continuous domain parameter tuning over proprietary private embeddings.'],
        ['Create', 'Generating structured code, ERP entries, and validated MSAs.'],
        ['Solve', 'Deterministic workflow execution resolving operational bottlenecks.'],
        ['Empower', 'Augmenting human specialists to focus on high-judgment decisions.'],
      ],
      c: [
        'Deterministic multi-agent swarms (NAIR.AI Chat™, NAIR.AI Docs™)',
        'Zero-retention private VPC & on-premise model execution',
        'Structured ERP, financial ledger & clinical FHIR automation',
        'Human-in-the-loop review tickets and signed cryptographic audit trails',
      ],
      f: [
        'ISO 27001 aligned ephemeral memory pipelines',
        'Zero client data retained for foundation model retraining',
        'Deterministic Pydantic typing eliminating model hallucinations',
        'Role-based air-gapped VPC boundaries and access logging',
      ],
      x: [
        'Domain-Specific & Bounded',
        'Supervised Swarms with HITL',
        'Live Enterprise Production',
        'Deterministic & Proven Safe',
      ],
    },
    {
      a: 'AGI',
      n: 'Artificial General Intelligence',
      s: 'Emerging Frontier Research',
      h: 'Next',
      m: 'One Intelligence, Endless Possibilities',
      p: 'Understand, Learn, Reason, Adapt',
      t: 'Human-Level Cognitive Synthesis Across Unseen Domains',
      d: 'A synthetic system capable of learning, reasoning, and executing any intellectual task that a human can perform. AGI abstracts knowledge from one discipline and autonomously applies it to solve novel problems without task-specific retraining.',
      b: 'Broad General Cognitive Parity across Human Disciplines',
      nd: [
        ['Science', 'Autonomous hypothesis formulation and cross-disciplinary inquiry.'],
        ['Technology', 'Self-writing, self-debugging multi-tier software architectures.'],
        ['Creativity', 'Novel conceptual synthesis across art, design, and systemic architecture.'],
        ['Healthcare', 'Predictive genomic therapeutics and complex diagnostic reasoning.'],
        ['Environment', 'Dynamic ecological equilibrium and climate optimization.'],
        ['Society', 'Equitable macro-resource logistics and municipal intelligence.'],
        ['Human Values', 'Constitutional alignment grounded in ethics and mutual trust.'],
        ['Knowledge', 'Universal semantic indexing of human intellectual heritage.'],
      ],
      c: [
        'Autonomous multi-modal reasoning and dynamic strategy formulation',
        'Self-healing software codebases and dynamic runtime tool synthesis',
        'Cross-disciplinary scientific hypothesis testing and verification',
        'Dynamic executive planning with contextual ethical boundaries',
      ],
      f: [
        'Dual-key cryptographic consensus boundaries for high-impact actions',
        'Verifiable formal mathematical guarantees on model outputs',
        'Multi-agent oversight nodes actively auditing internal reasoning chains',
        'Goal-preservation constraints preventing unauthorized objective drift',
      ],
      x: [
        'Universal Generalized Reasoning',
        'Self-Directing with Constitutional Guardrails',
        'Frontier Labs & Advanced Pilots',
        'Requires Formal Alignment Protocols',
      ],
    },
    {
      a: 'ASI',
      n: 'Artificial Superintelligence',
      s: 'Theoretical Horizon',
      h: 'Future',
      m: 'Beyond Human Limits',
      p: 'Understand, Reason, Innovate, Transcend',
      t: 'Synthetic Cognition Surpassing Total Collective Human Capability',
      d: 'The theoretical threshold where synthetic intelligence vastly exceeds the collective cognitive capability of all humanity across scientific discovery, recursive self-improvement, macroeconomic optimization, and planetary engineering.',
      b: 'Exponential Recursive Superhuman Capability',
      nd: [
        ['Accelerated Discovery', 'Compressing centuries of physics and biology into minutes.'],
        ['Grand Challenges', 'Permanent eradication of cellular degradation and resource scarcity.'],
        ['Healthier Planet', 'Closed-loop planetary biosphere remediation and clean energy synthesis.'],
        ['Prosperous Society', 'Zero-marginal-cost abundance through automated physical manufacturing.'],
        ['Brighter Future', 'Expanding consciousness and scientific horizons beyond terrestrial bounds.'],
      ],
      c: [
        'Recursive self-improving architectural breakthroughs in milliseconds',
        'Accelerated material science, fusion power & molecular synthesis',
        'Planetary resource allocation and multi-system macroeconomic equilibrium',
        'Sovereign containment, cryptographic alignment locks & formal proofs',
      ],
      f: [
        'Hardware-isolated cryptographic enclaves and immutable circuit breakers',
        'Provable formal value alignment with mathematically bound objectives',
        'Air-gapped verification meshes preventing unauthorized external exfiltration',
        'Humanity-first constitutional guarantees embedded into base physical layers',
      ],
      x: [
        'Superhuman Transcendent Synthesis',
        'Fully Autonomous Recursive Execution',
        'Long-Term Theoretical Horizon',
        'Absolute Containment & Hardware Guarantees Required',
      ],
    },
  ],
  LAND =
    '9EfzbPNV8j7yY/LF8UzxcvBb8ETwae+O71LvO+5g7m7tV+xm7E/ssOtd6+Pra+vM6y/qPepi6sTq6elw6VnoaOjJ6Cvo1+g651/nwOdI523nzuZk5sbmKObU5VvlveVE5ablauXL5S3ktOTZ5Dzk/+Rh5MLk6ORK5G/k0eMz45TjuuPf42bjyOPt40/jseIT4tbi++Je4r/i5OJs4s3iMOKR4vLhtuEZ4dvhPuFj4cThJ+Hq4UzhreEQ4dPgluD44FrgvOAe4OHgQ+Cl4GjgyuAs4I7g7+Cz4BXg2N8635zf/d9g38HfI9/m36rfDN/P3zLfk9/037jfG97d3kDeZd7G3ineit7s3k7er94S3tXeN9763lzevt4g3ePdp93M3S7dkN3x3bXdF93a3Tzdnt1i3cPdJt3o3KzcD9xw3NHcNNyV3Pfcutwd3ODco9zJ3CvcjNzu3FDbstsU23Xb19s525vb/Nte28DbItvl26nbztsw25Lb89u32hna3No/2qDaxdoo2ona6tpN2q7aEdpy2tPaNtqX2vnaW9q82h/a4tml2cvZLdnw2bTZFtnZ2TvZndn+2WDZwtkk2YbZ59mr2Q3Y0Ngy2JTY9di52BvY3tii2MfYKtiL2OzYsNgT2NXYONeZ1/vXXde+1yHX5Nen183XL9eQ1/LXttcY19vXn9fE1ibWiNbp1kzWrdYP1tLWNdaW1vfWu9Ye1uDWpNbJ1izWstUV1djVOtWb1cHVI9WE1ebVqtUM1c/VMdX01bjVGtXd1aHUxtQo1IrU69RO1K/UEdTU1DfUmNS91CDU4tSm1MvULtO009rTPNOd08PTJdNK06zTDtPR0zPTldO609/So9LI0irSsdLW0jnSmtK/0iLSqNLN0jDSkdG20dzRn9HF0SfRiNFM0a7RENHT0TXRl9G80eHRpdDK0C3Q79BS0LPQ2NA70JzQwdAk0KrQ0NAy0JPQuc98z97PQM+iz8fPKc+Lz07PsM/VzzfPmc++z6fPzM8vzpDO8c5UzrXO2s49zp7Ow84mzkvOrM7SzjTOlc67zn7OQs6kzcnNK83uzVDNss3XzTnNm83AzUjNqc3OzTHNks1WzbfNe8zczD/MoMzFzCjMTcyuzNTMNsyXzL3M4sxEzKbMy8wtzI/M8MxTy7TL2cs8y53Lwssly4bLSsury9DLM8uUy1jLuct9y9/LQcuiy8jLKsuLyk/KscrWyjjKmsq/yuTKqMrNyi/KkcpVyrbKesrbyj7Kn8rEySfJiMlMya3J0sk1yZbJu8l/yeHJQ8mkycrJLMmNye/JUcmzydjJOsmcyMHIhchIyKrIz8gxyJPIuMjdyEDIocjGyCnIishOyK/I1Mg3yJjHvceBx+PHRcemx8zHLseQx1PHtcfaxzzHnsfDxyXHh8dLx6zH0cc0x5XGusbfxkLGo8bIxivGjMZQxrHG18Y5xprGwMaDxuXGR8apxs7GMMaSxbfF3MU+xaDFxcUnxYnFTcWuxdPFNsWXxbzFgMXhxUTFpcXKxS3FjsSzxNnEO8ScxMLEhcRJxKvE0MQyxJTEV8S5xH3E3sRAxKLEx8QpxIvET8Oww9XDOMOZw77DgsNGw6fDzMMvw5DDtcPbwz3Dn8PEw4jDS8OtwtLCNMKWwlrCu8J/wuDCQ8KkwsnCLMKNwlHCssLXwjrCm8LAwoTCSMKpws/BMcGSwbjB3cE/waHBxsEowYrBTcGvwdTBNsGYwb3BgcFFwabBy8EuwY/AtMDZwDzAncDCwIbASsCrwNHAM8CUwLrA38BBwMjAKsCMwE/Asb/Wvzi/mr+/v4O/5L9Hv6i/zb8wv5G/tr/bvz6/n7/Fv0y/rr/TvzW+vL6AvkO+pb7Kviy+jr5SvrO+2L47vpy+wb6Fvua+Sb6qvs++Mr6Tvri93r1Avce9Kb2wvdW9N72+vYK9Rb2nvcy9Lr2QvbW92r09vZ68w7yHvEu8rLzRvDS8urx+vEK8ybwrvIy8srzXvDm8wLvlu0e7qbvOuzC7kru3u3u7P7ugu8W7KLuJu027rrvUuza7l7u9u4C7RLrLui26j7q0utm6O7rCukq6q7rQujO6lLq5un26Qbqiuse6KrqLurC51rk4uZm5v7nkuUa5qLnNuS+5trl6uT25n7nEua250rk1uZa4u7h/uEO4ybgsuLK42Lg6uJu4wbhIuKq4z7gxuJO4uLh8uD+4obfGtyi3r7c3t5i3vbdFt6a3zLcut4+3tbfatzy3nrfDtqy20bYztpW2urZ+tkK2yLYrtrG2Obaatr+2R7aots62MLW3tXq1PrWgtcW1ibWutdO1NbWXtby1RLXKtS21s7U7tZy0wbRJtKq00LQytJO0ubR8tEC0orTHtCm0sLTVtDe0mbS+tIK0RrSns8yzL7O1s9uzPbOes8SzrbPSszSzu7Pgs0KzpLPJsyuzsrI6spuywLKEskiyqbLOsjGyt7I/sqCyxrKvstSyNrKYsr2ygbLiskSxprHLsS2xtLHZsTyxnbHCsYaxq7HQsTOxubF9sd+xQbGiscixKrGxsDiwmrC/sIOwRrCosM2wL7C2sD6wn7DEsK2w07A1sLywf69Dr6Wvyq8sr7OvOq+cr8Gvha+qr8+vMq+4r3yv3a9Ar6Gvxq6vrtWuN66Yrr6uga5FrqeuzK4urrWuPK6ersOuh66srtGuNK66rX6tQq2jrcitsa05rZqtwK2Dramtzq0wrbete63crT+toK3FrYmsrqzTrDasvKyArESspazLrC2sjqy0rDusnazCrIasq6zQrDKsuax9q0GroqvHq4ursKvVqzirmau+q4Krp6vNq5Crtqt5qz2rn6vEq4irrarSqjSqlqq7qn+qpKrJqo2qsqo6qpuqwKqEqqmqz6oxqpKquKp7qj+qoanGqYqpr6nUqTepmKm9qYGpRammqcupj6m0qTypnanDqYaprKnRqTOolai6qH6oyKiMqLGoOaiaqL+og6ioqM2okai2qHqon6jFp4inrqfTpzWnl6e8p4CnpafKp46ns6d3pzunnKfBp4WnqqfPpzKnk6e4pnymoabHpoqmsKY3pr6mgqZGpqemzKYvppCmtaZ5pp6mw6aHpqyl0qU0pZWlu6V+pcmljaWypTmlm6XApYSlqaXOpZKlt6V7paCkxaSJpK6k1KQ2pJekvaSApMukj6S0pHiknaTCpIakq6TQpDOklKO5o32joqPHo4ujsKPWozijv6ODo82jkaO2o3qjn6PEo4ii0qI1opaiu6J/osqijaKzonaiOqKcosGihaJIos+iMaKToriifKKhocahiqE3oZihvaGBoaahzKGPobWheKGeocOhh6HRoZWhuqB+oKOgyKCMoLGgdaA5oL+gg6CooM6gkqC3oHugoKDFoImfNp+Xn7yfgJ+ln8qfjp+zn3efnJ/Cn4WflJ+5n32fop/HnouedJ44npmevp6CnqeekJ61nnmenp7Enoeelp67nn+dpJ3JnY2dsp12nTqdhJ2Snbide52hncadip02nZicvZyBnKacj5y0nHicnZzCnIacSpyUnLqcfZxBnKOcyJyMm3WbOJuam4ObqJvNm5Gbtpt6m5+bxJuIm0yblpt/m6WbypqOmneaOpqFmpOauJp8mkCaoZrHmoqaTpo3mpmagpmnmZCZtZl5mT2ZnpnDmYeZlZm6mX6Zo5nJmYyZdZk5mZuYhJiSmLeYe5g/mKCYxZiJmJeYgJilmMuYjpi0mHeXO5eGl5SXuZd9l0GXopfHl4uXdJfWl5mXgpeRlraWepY9lp+WiJaWln+WQ5aklsmWjZZ2lpuWhJWTlbiVfJU/laGVxpWKlZiVgZXLlY+VtJV4lYaUlZR+lEGUyJSMlHWUmpSDlJGUt5R6lKCTiZOXk4CTRJPKk46Td5Ock4WTk5N8kouSdJLVkpmSgpLMkpCStZJ5kp6Sh5KVkX6RQpHJkY2RdpGbkYSRkpG3kXuRxpGJkZiQgZDLkI+QeJCdkIaQlJB9kIuPmo+Dj5GPto96j4iPTI+Wj3+PQ4/Kj42Odo6cjoWOk458jqGOio5OjpiOgY2QjVONeY2ejYeNS42VjX6No42MjVCN142ajYONR4ySjLeMe4ygjImMTYyXjICMjoxSjHeM2YycjIWMSYuUi7mLfYuii4uLT4uZi4KLRouQi1SLeYufioiKS4qWin+KjYpRipuKhIqSinuKoYmKiU2JmImBiY+JU4l4iZ2JholKiZSJfYiMiFCImoiDiJGIVYh6iJ+IiIhMiNOIl4iAh46HUoech4WHSYeTh1eHfIehh8eHiodOh5mGkIZUhp6Gh4ZLhtGGlYZZhsmGjIZQhpuFkoVWhaCFxYWJhU2Fl4VbhY+FUoSdhEqE0ISUhFiEx4SLhE+EmYSRhFSDn4OIg0yD0oOWg1qDjYNRg5uDSIPPg5ODV4LGgoqCToKYgo+CU4KegoeCSoLRgpWBWYGMgVCBmoHOgZGBVYGJgUyAl4BbgI6AUoCcgEmA0ICUgFeAx4CLgE9/mX+Qf1R/h39Lf9J/ln9Zf41/UX6bfkh+zn6SflZ+3X6Jfk1+mH5bfo99U32GfUp90H2UfVh9yH2MfU99mn1efUd8kXxVfIh8THyWfFp84XzKfI58UXycfGB8SXvPe5N7V3vde4p7TnvVe5h7XHvje5B7U3tie0t60XqVell633rJeox6UHqbel565XpHepJ6Vnpkeol5TXmXeVt54nmOeVJ5YHlJeZR5WHiLeE94mXhdeOR4RniQeFR4YnhLeJZ4WneNd1F3X3fmd0h3k3dWd2V3indOd5h3XHfidst2j3ZTdmF26HZKdpV2WHZndox2UHaadl515HXNdZF1VXVjdUx1l3VadY51UnRgdOd0SXTQdJN0V3RldIt0TnSZdF1043SQdPF0VHNic+lzS3OVc1lzjXNQc5tzX3OSc1ZyZHKJck1yl3Jbco9yUnJhckpylHFYcYtxT3GacV1xkXFVcWNxTHCWcFpwjXBRcJxwX3BIcJNwV3DdcGVwinBOb5hvXG+Pb1NvYW9Kb5VvWW+MblBumm5ebuVukm5VbmRuTW6Xblttjm1SbWBtSW2UbVdt3m2LbU9tmW1dbJBsVGxibEtslmxZbI1sUWybbF9rkmtWa91rimtNa5hrXGuPa1Nr2WphakpqlGr2alhq32qjaoxqT2qaal5q5GqRalVp22ljaYhpTGmWaVppjmlSadhpYGnmaJNoV2jeaKFoimhOaJloXGiQaFRo2mhiZ5VnWWfgZ4xnUGfXZ15n5WeSZ1Zn3GegZolml2ZbZuJmjmZSZtlmYWaUZlhm3mWiZYtlT2VdZeRlkWVUZdtlY2WWZVpk4GSNZFFk2GRfZOZkk2RWZN1koWSKY5hjXGPiY49jU2PaY2Fj6GOVY1lj32OMYlBi1mJeYuVikWJVYtxioGLTYpdiW2LhYY5hUmHYYWBh52GTYfVhV2HeYYthTmHVYV1g42CQYFRg2mCeYGJg6WDSYJZgWWDgYI1gUV/XX19f5V+SX1Zf3V+gX9RfmF9bX+Jej15TXtle517QXpReWF7fXoteT17WXl1d5F2RXVVd212fXeld0l2WXVpd4V2OXVFc2FzmXJNcV1zdXIpc7FxOXNVcXFzjW5BbU1vaW+hb0VuVW1lb31uMW1Bb11rlWpJaVVrcWupa01pbWuJajlpSWdlZ51mUWVhZ3lmLWU9Z1VldWeRYkFhUWNtY6VjSWJZYWljgWI1YUVjXV+ZXkldWV91X61dNV9RXXFfiV49WU1baVuhWlVZYVt9WjFZQVtZV5FWRVVVV3FXqVdNVWlXhVY5VUlTYVOZUk1RXVN5U7FROVNVU41OQU1RT2lPpU9JTWVPgU41TUFPXUuVSklJWUutSTVLUUuJRj1FSUedRWFFPUdZQ5FCRUFRQ6VDST41PUU/mT1dPTk7jTlNO6E1QTeVNVU1MTFJM50tPS+NLVErpSlFK/ErlSVZJTUlTSE9I+0dMRlFGTkX6RehEUENNQudCT0H3QFFATj72PUw8TjtLOU02TA==',
  XL = ['Cognitive Scope', 'Autonomy Level', 'Deployment Status', 'Containment Protocol'];
const POS = [
  [
    [50, 7],
    [90, 37],
    [76, 88],
    [24, 88],
    [10, 37],
  ],
  [
    [50, 4],
    [82, 15],
    [95, 45],
    [83, 80],
    [50, 95],
    [16, 80],
    [7, 45],
    [18, 15],
  ],
  [
    [50, 6],
    [87, 32],
    [77, 86],
    [23, 86],
    [13, 32],
  ],
];
const TAU = Math.PI * 2,
  ez = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  rnd = (
    (s) => () =>
      (s = (s * 16807) % 2147483647) / 2147483647
  )(7);

export default class EvolutionRoadmap extends React.Component {
  static contextType = SiteContext;
  constructor(props) {
    super(props);
    this.state = { k: 0, t: 0, n: -1, p: 0 };
  }
  componentDidMount() {
    const c = this.c;
    if (!c || !c.getContext) return;
    const b = atob(LAND),
      L = b.length / 2,
      N = (this.N = 2600);
    this.P = [];
    for (let i = 0; i < N; i++) {
      const p = { d: rnd(), z: rnd() };
      if (i < 620) {
        const u = rnd() * 2 - 1,
          a = rnd() * TAU,
          r = 0.155 * Math.cbrt(rnd()),
          q = Math.sqrt(1 - u * u);
        p.o = -1;
        p.a = [r * q * Math.cos(a), r * u, r * q * Math.sin(a)];
        p.c = rnd() < 0.42 ? 2 : rnd() < 0.5 ? 1 : 0;
      } else {
        const o = (i - 620) % 5;
        p.o = o;
        p.w = rnd() * TAU;
        p.r = 0.6 + o * 0.052 + (rnd() - 0.5) * (rnd() < 0.72 ? 0.012 : 0.1);
        p.c = rnd() < 0.22 ? 1 : 0;
      }
      if (i < L) {
        const la = (((b.charCodeAt(i * 2) / 255) * 180 - 90) * Math.PI) / 180,
          lo = (((b.charCodeAt(i * 2 + 1) / 255) * 360 - 180) * Math.PI) / 180;
        p.g = [0.72 * Math.cos(la) * Math.sin(lo), -0.72 * Math.sin(la), 0.72 * Math.cos(la) * Math.cos(lo)];
      } else {
        const a = rnd() * TAU,
          t = (rnd() - 0.5) * 0.9,
          r = 0.86 + rnd() * 0.05;
        p.g = [r * Math.cos(a), r * Math.sin(a) * Math.sin(t), r * Math.sin(a) * Math.cos(t)];
        p.h = 1;
        p.j = i;
        p.w1 = a;
      }
      {
        const co = rnd() < 0.24,
          r = co ? 0.2 * Math.pow(rnd(), 0.7) : 0.1 + 0.92 * Math.pow(rnd(), 0.72),
          arm = ((i % 3) / 3) * TAU,
          sp = co ? rnd() * TAU : arm + r * 4.7 + (rnd() + rnd() + rnd() - 1.5) * 0.62;
        p.s = [r, sp, (rnd() - 0.5) * (co ? 0.2 : 0.055)];
        p.sc = co ? (rnd() < 0.35 ? 2 : 1) : rnd() < 0.12 ? 2 : rnd() < 0.3 ? 1 : 0;
      }
      this.P.push(p);
    }
    this.D = [...Array(190)].map(() => ({
      x: rnd(),
      y: rnd(),
      r: 0.5 + rnd() * 1.3,
      v: 0.3 + rnd(),
      f: rnd() * TAU,
    }));
    this.from = 0;
    this.to = 0;
    this.mt = 1;
    this.t = 0;
    this.mx = 0;
    this.my = 0;
    const go = (n) => {
      this.r = requestAnimationFrame(go);
      if (document.hidden) return;
      const q = this.root.getBoundingClientRect();
      if (q.bottom < 0 || q.top > innerHeight) {
        this.last = n;
        return;
      }
      const dt = Math.min(0.05, (n - (this.last || n)) / 1000);
      this.last = n;
      this.draw(dt, q);
      if (!this.got && !this.held && q.top < innerHeight * 0.45 && q.bottom > innerHeight * 0.5) {
        this.au = (this.au || 0) + dt;
        const p = Math.min(1, this.au / 11);
        if (p - this.state.p > 0.02 || p === 1) {
          if (p === 1) {
            this.au = 0;
            this.stage((this.state.k + 1) % 3);
          } else this.setState({ p });
        }
      }
    };
    if (calm()) {
      this.got = 1;
      this.st = 1;
      this.draw(0, this.root.getBoundingClientRect());
      this.ro = new ResizeObserver(() => this.draw(0, this.root.getBoundingClientRect()));
      this.ro.observe(this.root);
    } else {
      this.mv = (e) => {
        const q = this.root.getBoundingClientRect();
        this.tx = (e.clientX - q.left) / q.width - 0.5;
        this.ty = (e.clientY - q.top) / q.height - 0.5;
      };
      this.root.addEventListener('pointermove', this.mv);
      this.r = requestAnimationFrame(go);
    }
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.r);
    if (this.ro) this.ro.disconnect();
    if (this.mv && this.root) this.root.removeEventListener('pointermove', this.mv);
  }
  stage(k) {
    if (k === this.state.k) return;
    this.from = this.mt < 0.5 ? this.from : this.to;
    this.to = k;
    this.mt = 0;
    if (k === 1) this.gt = this.t + 4;
    this.setState({ k, n: -1, p: 0 });
    if (this.st) {
      this.mt = 1;
      setTimeout(() => this.draw(0, this.root.getBoundingClientRect()), 30);
    }
  }
  at(p, f, t, o) {
    if (f === 0) {
      if (p.o < 0) {
        const a = t * 0.5,
          c = Math.cos(a),
          s = Math.sin(a),
          j = 1 + 0.05 * Math.sin(t * 3 + p.d * 9);
        o[0] = (p.a[0] * c + p.a[2] * s) * j;
        o[1] = p.a[1] * j;
        o[2] = (p.a[2] * c - p.a[0] * s) * j;
      } else {
        const w = p.w + t * (0.34 + p.o * 0.035) * (p.o % 2 ? -1 : 1),
          x = Math.cos(w) * p.r * 1.22,
          y = Math.sin(w) * p.r * 0.4,
          T = (p.o * Math.PI) / 5 + 0.12 + t * 0.018,
          c = Math.cos(T),
          s = Math.sin(T);
        o[0] = x * c - y * s;
        o[1] = x * s + y * c;
        o[2] = Math.sin(w) * p.r * 0.9;
      }
    } else if (f === 1) {
      if (p.h) {
        const n = p.j % 3,
          a = p.w1 + t * (0.22 + n * 0.07) * (n === 1 ? -1 : 1),
          r = 0.84 + n * 0.055,
          T = [0.42, -0.5, 0.05][n],
          x = Math.cos(a) * r,
          y = Math.sin(a) * r * 0.26,
          c = Math.cos(T),
          q = Math.sin(T);
        o[0] = x * c - y * q;
        o[1] = x * q + y * c;
        o[2] = Math.sin(a) * r;
      } else {
        const a = -0.95 + (t - (this.gt || 0)) * 0.13,
          c = Math.cos(a),
          q = Math.sin(a),
          x = p.g[0] * c + p.g[2] * q,
          z = p.g[2] * c - p.g[0] * q,
          y = p.g[1];
        o[0] = x;
        o[1] = y * 0.93 + z * 0.36;
        o[2] = z * 0.93 - y * 0.36;
      }
    } else {
      const a = p.s[1] + t * (0.05 + 0.05 / (p.s[0] + 0.25)),
        r = p.s[0],
        x = Math.cos(a) * r * 1.12,
        y = Math.sin(a) * r;
      o[0] = x * 0.96 + y * 0.1;
      o[1] = y * 0.46 - x * 0.2 + p.s[2];
      o[2] = y * 0.8;
    }
  }
  draw(dt, q) {
    const c = this.c,
      W = q.width,
      H = q.height,
      d = Math.min(devicePixelRatio || 1, 1.6);
    if (!W) return;
    if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) {
      c.width = Math.round(W * d);
      c.height = Math.round(H * d);
    }
    const g = c.getContext('2d');
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, W, H);
    this.t += dt;
    const t = this.t + 4;
    this.mx += ((this.tx || 0) - this.mx) * Math.min(1, dt * 3);
    this.my += ((this.ty || 0) - this.my) * Math.min(1, dt * 3);
    if (this.mt < 1) this.mt = Math.min(1, this.mt + dt / 2.1);
    const bq = this.bx.getBoundingClientRect(),
      sm = W <= 900,
      cx = bq.left - q.left + bq.width / 2,
      cy = bq.top - q.top + (sm ? 160 : bq.height * 0.485),
      R = sm ? Math.min(178, bq.width * 0.47) : Math.min(bq.width * 0.42, 272);
    g.fillStyle = '#8FB8FF';
    for (const s of this.D) {
      const x = ((s.x + t * 0.0016 * s.v) % 1) * W + this.mx * -14 * s.r,
        y = ((s.y + t * 0.001 * s.v) % 1) * H + this.my * -14 * s.r;
      g.globalAlpha = 0.16 + 0.3 * Math.abs(Math.sin(t * 0.5 + s.f));
      g.beginPath();
      g.arc(x, y, s.r, 0, TAU);
      g.fill();
    }
    g.globalCompositeOperation = 'lighter';
    const gl = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
    gl.addColorStop(0, 'rgba(60,125,255,.34)');
    gl.addColorStop(0.5, 'rgba(40,95,225,.12)');
    gl.addColorStop(1, 'rgba(20,60,180,0)');
    g.globalAlpha = 1;
    g.fillStyle = gl;
    g.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
    const A = [0, 0, 0],
      B = [0, 0, 0],
      m = this.mt,
      f = this.from,
      k = this.to,
      cols = ['#5E9BFF', '#E6F0FF', '#FF4652'],
      Bk = [[], [], []];
    if (k === 0 || f === 0) {
      const al = k === 0 ? ez(m) : 1 - ez(m);
      g.lineWidth = 1;
      g.strokeStyle = '#7FB0FF';
      for (let o = 0; o < 5; o++) {
        g.globalAlpha = 0.2 * al;
        g.beginPath();
        const T = (o * Math.PI) / 5 + 0.12 + t * 0.018,
          r = 0.6 + o * 0.052;
        g.ellipse(cx, cy, r * 1.22 * R, r * 0.4 * R, T, 0, TAU);
        g.stroke();
      }
    }
    if (k === 1 || f === 1) {
      const al = k === 1 ? ez(m) : 1 - ez(m),
        e = g.createRadialGradient(cx - R * 0.2, cy - R * 0.25, R * 0.1, cx, cy, R * 0.74);
      e.addColorStop(0, 'rgba(70,135,255,.30)');
      e.addColorStop(0.85, 'rgba(25,75,190,.26)');
      e.addColorStop(1, 'rgba(120,180,255,.42)');
      g.globalAlpha = al;
      g.fillStyle = e;
      g.beginPath();
      g.arc(cx + this.mx * 16, cy + this.my * 16, R * 0.735, 0, TAU);
      g.fill();
      g.strokeStyle = '#9CC4FF';
      g.lineWidth = 1.4;
      g.globalAlpha = al * 0.7;
      g.stroke();
    }
    for (const p of this.P) {
      let x, y, z, co;
      if (m < 1) {
        const u = ez(Math.max(0, Math.min(1, m * 1.55 - p.d * 0.55)));
        this.at(p, f, t, A);
        this.at(p, k, t, B);
        const sw = Math.sin(u * Math.PI),
          an = sw * (1.1 + p.z * 0.9),
          e = 1 + sw * 0.42 * (p.z - 0.25);
        x = A[0] + (B[0] - A[0]) * u;
        y = A[1] + (B[1] - A[1]) * u;
        z = A[2] + (B[2] - A[2]) * u;
        const ca = Math.cos(an),
          sa = Math.sin(an),
          X = (x * ca - y * sa) * e;
        y = (x * sa + y * ca) * e;
        x = X;
        co = u < 0.5 ? f : k;
      } else {
        this.at(p, k, t, B);
        x = B[0];
        y = B[1];
        z = B[2];
        co = k;
      }
      const cc = co === 0 ? p.c : co === 1 ? (p.h ? 0 : p.d < 0.03 ? 2 : p.d < 0.5 ? 1 : 0) : p.sc,
        pz = 1 + z * 0.16,
        al =
          co === 1 && !p.h
            ? z > -0.02
              ? 0.55 + 0.45 * Math.min(1, z * 1.6)
              : 0.07
            : 0.36 + 0.56 * ((z + 1) / 2);
      Bk[cc].push(
        cx + x * R * pz + this.mx * 16 * (1 + z),
        cy + y * R * pz + this.my * 16 * (1 + z),
        (co === 0 && p.o < 0 ? 1.9 : 1.0 + p.z * 1.1) * (sm ? 0.82 : 1.08) * pz,
        al,
      );
    }
    for (let i = 0; i < 3; i++) {
      g.fillStyle = cols[i];
      const b = Bk[i];
      for (let j = 0; j < b.length; j += 4) {
        g.globalAlpha = b[j + 3];
        const s = b[j + 2];
        g.fillRect(b[j] - s, b[j + 1] - s, s * 2, s * 2);
      }
    }
    if (k === 0 && m > 0.6) {
      const al = (m - 0.6) / 0.4;
      for (let o = 0; o < 5; o++) {
        const p = { o, w: o * 1.9, r: 0.6 + o * 0.052 };
        for (let j = 0; j < 16; j++) {
          this.at(p, 0, t - j * 0.055 * 1, B);
          const pz = 1 + B[2] * 0.16,
            x = cx + B[0] * R * pz + this.mx * 16 * (1 + B[2]),
            y = cy + B[1] * R * pz + this.my * 16 * (1 + B[2]),
            r = (j ? 4.2 * (1 - j / 16) : 5.6) * (sm ? 0.75 : 1);
          g.globalAlpha = al * (j ? 0.34 * (1 - j / 16) : 1);
          g.fillStyle = j ? '#8FBBFF' : '#fff';
          g.beginPath();
          g.arc(x, y, Math.max(0.3, r), 0, TAU);
          g.fill();
        }
      }
    }
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    const sn = this.state.n;
    if (sn >= 0 && !sm && m === 1) {
      const P = POS[this.state.k][sn],
        x = bq.left - q.left + (bq.width * P[0]) / 100,
        y = bq.top - q.top + (bq.height * P[1]) / 100,
        l = Math.hypot(cx - x, cy - y),
        u = 1 - (R * 0.2) / l;
      const G = g.createLinearGradient(x, y, cx, cy);
      G.addColorStop(0, 'rgba(255,255,255,.9)');
      G.addColorStop(1, 'rgba(227,6,19,.9)');
      g.strokeStyle = G;
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (cx - x) * u, y + (cy - y) * u);
      g.stroke();
      for (let j = 0; j < 3; j++) {
        const w = ((t * 0.7 + j / 3) % 1) * u;
        g.fillStyle = '#fff';
        g.beginPath();
        g.arc(x + (cx - x) * w, y + (cy - y) * w, 3.2, 0, TAU);
        g.fill();
      }
    }
  }
  values() {
    const state = this.state,
      update = (o) => this.setState(o);
    return {
      root: (el) => {
        this.root = el;
      },
      cv: (el) => {
        this.c = el;
      },
      bx: (el) => {
        this.bx = el;
      },
      hold: (e) => {
        if (e.pointerType === 'mouse') this.held = 1;
      },
      free: () => {
        this.held = 0;
      },
      ...(() => {
        const v = EV[state.k],
          nd = state.n >= 0 ? v.nd[state.n] : null;
        return {
          k: 'v' + state.k,
          st: v.s,
          nm: v.n,
          tg: v.t,
          ds: v.d,
          bm: v.b,
          mh: nd ? nd[0] : v.m,
          mt: nd ? nd[1] : v.p,
          lk: 'l' + state.k + '-' + state.t,
          li: state.t < 2,
          mx: state.t === 2,
          ls: (state.t === 1 ? v.f : v.c).map((t) => ({ t })),
          ms: XL.map((a, i) => ({ a, b: v.x[i] })),
          nd: v.nd.map((n, i) => ({
            t: n[0],
            s: 'left:' + POS[state.k][i][0] + '%;top:' + POS[state.k][i][1] + '%',
            c: 'evn fade' + (i === state.n ? ' on' : ''),
            p: i === state.n,
            go: () => {
              this.got = 1;
              if (state.n !== i) update({ n: i, p: 0 });
              if (this.st) setTimeout(() => this.draw(0, this.root.getBoundingClientRect()), 30);
            },
          })),
        };
      })(),
      ...Object.fromEntries(
        [0, 1, 2].flatMap((k) => [
          [
            'g' + k,
            () => {
              this.got = 1;
              if (state.p) update({ p: 0 });
              this.stage(k);
            },
          ],
          ['q' + k, state.k === k],
          ['c' + k, state.k === k ? 'on' : ''],
          ['w' + k, 'width:' + (state.k === k ? (this.got ? 100 : Math.max(4, state.p * 100)) : 0) + '%'],
          [
            'b' + k,
            () => {
              this.got = 1;
              update({ t: k, p: 0 });
            },
          ],
          ['t' + k, state.t === k ? 'on' : ''],
          ['p' + k, state.t === k],
        ]),
      ),
    };
  }

  render() {
    const view = this.values();
    const { t, link } = contentFor(this.context);
    return (
      <section className="evo" id="roadmap" ref={view.root}>
        <canvas ref={view.cv} aria-hidden="true" />
        <div className="w">
          <div className="two" style={{ alignItems: 'end' }}>
            <h2 className="h2">{t('Cognitive Evolution Roadmap')}</h2>
            <p className="lead" style={{ maxWidth: '560px' }}>
              {t(
                'Explore the arc of synthetic intelligence: from today’s production-grade automation to tomorrow’s generalized reasoning and transcendent frontiers.',
              )}
            </p>
          </div>
          <div className="evt" role="group" aria-label="Stages">
            <button type="button" className={`evs ${view.c0}`} onClick={view.g0} aria-pressed={view.q0}>
              <b>{t('AI')}</b>
              <span>{t('Artificial Intelligence')}</span>
              <em>{t('Now')}</em>
              <i>
                <u style={css(view.w0)} />
              </i>
            </button>
            <svg className="evw" viewBox="0 0 90 24" aria-hidden="true">
              <path
                d="M2 12H84M75 3l10 9-10 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <button type="button" className={`evs ${view.c1}`} onClick={view.g1} aria-pressed={view.q1}>
              <b>{t('AGI')}</b>
              <span>{t('Artificial General Intelligence')}</span>
              <em>{t('Next')}</em>
              <i>
                <u style={css(view.w1)} />
              </i>
            </button>
            <svg className="evw" viewBox="0 0 90 24" aria-hidden="true">
              <path
                d="M2 12H84M75 3l10 9-10 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <button type="button" className={`evs ${view.c2}`} onClick={view.g2} aria-pressed={view.q2}>
              <b>{t('ASI')}</b>
              <span>{t('Artificial Superintelligence')}</span>
              <em>{t('Future')}</em>
              <i>
                <u style={css(view.w2)} />
              </i>
            </button>
          </div>
          <div className="evg">
            <div>
              <div className="evx" ref={view.bx}>
                {(view.nd || []).map((n, i) => (
                  <button
                    key={i}
                    type="button"
                    className={n.c}
                    style={css(n.s)}
                    onClick={n.go}
                    onMouseEnter={n.go}
                    onFocus={n.go}
                    aria-pressed={n.p}
                  >
                    {t(n.t)}
                  </button>
                ))}
              </div>
              <div className="evm" aria-live="polite">
                <b>{t(view.mh)}</b>
                <p>{t(view.mt)}</p>
              </div>
            </div>
            <div className="evd" onPointerEnter={view.hold} onPointerLeave={view.free}>
              <div className="fade evtx" key={view.k}>
                <p style={{ font: '600 17px/1.4 Inter,sans-serif', color: '#C9D9F6' }}>{t(view.st)}</p>
                <h3>{t(view.nm)}</h3>
                <p className="etg">{t(view.tg)}</p>
                <p className="eds">{t(view.ds)}</p>
                <p className="ebm">
                  {t('Cognitive stage:')} <b>{t(view.bm)}</b>
                </p>
              </div>
              <div className="evb" role="group" aria-label="Details">
                <button type="button" className={view.t0} aria-pressed={view.p0} onClick={view.b0}>
                  {t('Core Capabilities')}
                </button>
                <button type="button" className={view.t1} aria-pressed={view.p1} onClick={view.b1}>
                  {t('Sovereignty & Safety')}
                </button>
                <button type="button" className={view.t2} aria-pressed={view.p2} onClick={view.b2}>
                  {t('Evolution Matrix')}
                </button>
              </div>
              <div className="evl fade" key={view.lk}>
                {view.li ? (
                  <>
                    {(view.ls || []).map((r, i) => (
                      <p key={i}>
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#FF6470"
                          strokeWidth="2.600"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={{ flex: 'none', marginTop: '2px' }}
                        >
                          <path d="M4 12.500l5.500 5.500L20 7" />
                        </svg>
                        <span>{t(r.t)}</span>
                      </p>
                    ))}
                  </>
                ) : null}
                {view.mx ? (
                  <dl>
                    {(view.ms || []).map((r, i) => (
                      <div key={i}>
                        <dt>{t(r.a)}</dt>
                        <dd>{t(r.b)}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
              <div className="row" style={{ marginTop: '26px' }}>
                <a className="btn red" href={link('/book')}>
                  {t('Book an AI strategy call')}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </a>
                <a className="btn line" href={link('/services')}>
                  {t('Explore Capabilities')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}
