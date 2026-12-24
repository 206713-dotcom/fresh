const t=String.raw;
export const LAB_EQUATIONS={
 pulsar:[t`f=\frac1P,\qquad R_{\mathrm{LC}}=\frac{cP}{2\pi}`,t`\cos\theta=\cos\alpha\cos\zeta+\sin\alpha\sin\zeta\cos\phi`,t`I=\exp\!\left(-\frac{\theta^2}{2\sigma^2}\right)+\exp\!\left(-\frac{(\pi-\theta)^2}{2\sigma^2}\right)`],
 blackhole:[t`R_{\mathrm s}=\frac{2GM}{c^2}`,t`r_{\mathrm{photon}}=\frac32R_{\mathrm s},\qquad r_{\mathrm{ISCO}}=3R_{\mathrm s}`,t`\frac{\mathrm d\tau}{\mathrm dt}=\sqrt{1-\frac{R_{\mathrm s}}r}`,t`z=\frac1{\sqrt{1-R_{\mathrm s}/r}}-1`],
 aurora:[t`\gamma=1+\frac{K}{m_e c^2}`,t`p=\frac{\sqrt{K(K+2m_ec^2)}}c`,t`r_{\mathrm L}=\frac{p\sin\psi}{|q|B}`,t`f_{\mathrm{gyro}}=\frac{|q|B}{2\pi\gamma m_e}`],
 comet:[t`M=2\pi f,\qquad E-e\sin E=M`,t`r=a(1-e\cos E)`,t`P=2\pi\sqrt{\frac{a^3}{GM_\odot}}`,t`v=\sqrt{GM_\odot\!\left(\frac2r-\frac1a\right)}`]
};
export const LAB_FEATURE_EQUATIONS={
 pulsar:{star:t`f=\frac1P`,beam:LAB_EQUATIONS.pulsar[1],observer:LAB_EQUATIONS.pulsar},
 blackhole:{horizon:LAB_EQUATIONS.blackhole[0],disk:LAB_EQUATIONS.blackhole[1],clock:LAB_EQUATIONS.blackhole.slice(2)},
 aurora:{earth:t`\mathbf F=q(\mathbf v\times\mathbf B)`,curtain:t`\text{Atomic and molecular transitions}\longrightarrow\text{visible emission}`,particle:LAB_EQUATIONS.aurora.slice(1)},
 comet:{nucleus:t`\text{Illustrative activity}\propto\frac1{r^2}`,ion:t`\hat{\mathbf d}_{\mathrm{anti\text{-}solar}}=\frac{\mathbf r}{\lVert\mathbf r\rVert}`,orbit:LAB_EQUATIONS.comet}
};
