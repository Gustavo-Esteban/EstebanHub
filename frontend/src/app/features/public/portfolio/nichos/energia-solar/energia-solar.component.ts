// @ts-nocheck -- demo portada de HTML puro, com tipagem solta; isolada do resto do app.
import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Landing page demonstrativa premium para portfólio (EstebanHub),
 * com identidade própria deste nicho.
 * Requer: npm install gsap
 * Assets em src/assets/portfolio/ (imagens e vídeos do pacote).
 * Marca fictícia. Ao usar para um cliente, troque o href do botão
 * flutuante pelo WhatsApp real (https://wa.me/55DDDNUMERO).
 */
@Component({
  selector: 'app-energia-solar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './energia-solar.component.html',
  styleUrls: ['./energia-solar.component.scss'],
})
export class EnergiaSolarComponent implements AfterViewInit, OnDestroy {
  nome = '';
  whats = '';
  interesse = '';
  mensagem = '';
  enviado = false;

  constructor(private host: ElementRef<HTMLElement>) {}

  enviar(): void {
    // Demonstração: conecte aqui ao WhatsApp/CRM do cliente.
    this.enviado = true;
  }

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;

      const hasGsap = true;
      if(!hasGsap) root.classList.add('no-gsap');

      var itens=['Economia na conta de luz','Projeto sob medida','Homologação inclusa','Monitoramento no celular','Parcelamento disponível','Visita técnica gratuita'];
      var seq=itens.map(function(i: any){return '<span>'+i+' <b>✦</b></span>';}).join('');
      (root.querySelector('#marquee-track') as any).innerHTML=seq+seq;

      var bar=(root.querySelector('.progress') as any), header=(root.querySelector('header') as any);
      function onScroll(){
        var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
        bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';
        header.classList.toggle('scrolled',h.scrollTop>40);
      }
      addEventListener('scroll',onScroll,{passive:true}); onScroll();

      var glow=(root.querySelector('#glow') as any);
      if(glow && matchMedia('(pointer:fine)').matches){
        addEventListener('pointermove',function(e: any){
          glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; glow.style.opacity='1';
        },{passive:true});
      }

      if(hasGsap){
        gsap.registerPlugin(ScrollTrigger);
        gsap.to('.line-mask>span',{y:0,duration:1.15,stagger:.14,ease:'power4.out',delay:.15});
        gsap.from('.hero p.lead,.hero-ctas',{y:36,opacity:0,duration:1,stagger:.15,ease:'power3.out',delay:.7});
        gsap.from('.hero-bar div',{y:30,opacity:0,duration:.9,stagger:.1,ease:'power3.out',delay:.95});
        gsap.to('.hero-media',{yPercent:15,ease:'none',
          scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){
          gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',
            scrollTrigger:{trigger:el,start:'top 87%'}});
        });
      }else{
        var io=new IntersectionObserver(function(es: any){
          es.forEach(function(en: any){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
        },{threshold:.12});
        root.querySelectorAll('[data-reveal]').forEach(function(el: any){io.observe(el);});
      }

      root.querySelectorAll('[data-count]').forEach(function(el: any){
        var target=parseFloat((el as any).dataset.count), suffix=(el as any).dataset.suffix||'', started=false;
        function run(){
          if(started) return; started=true;
          var t0=performance.now();
          function tick(t: any){
            var p=Math.min((t-t0)/1600,1), e=1-Math.pow(1-p,3);
            el.textContent=Math.round(target*e).toLocaleString('pt-BR')+suffix;
            if(p<1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        new IntersectionObserver(function(es,o){
          if(es[0].isIntersecting){run();o.disconnect();}
        },{threshold:.4}).observe(el);
      });

      if(matchMedia('(pointer:fine)').matches){
        root.querySelectorAll('.card').forEach(function(card: any){
          card.addEventListener('pointermove',function(e: any){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
            card.style.setProperty('--mx',(x*100)+'%');
            card.style.setProperty('--my',(y*100)+'%');
            card.style.transform='perspective(900px) rotateX('+((.5-y)*7)+'deg) rotateY('+((x-.5)*9)+'deg) translateY(-4px)';
          });
          card.addEventListener('pointerleave',function(){card.style.transform='';});
        });
        root.querySelectorAll('.btn').forEach(function(btn: any){
          btn.addEventListener('pointermove',function(e: any){
            var r=btn.getBoundingClientRect();
            btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.13)+'px,'+((e.clientY-r.top-r.height/2)*.22)+'px)';
          });
          btn.addEventListener('pointerleave',function(){btn.style.transform='';});
        });
      }

      /* simulador de economia */
      function fmt(v: any){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});}
      var inConta=(root.querySelector('#in-conta') as any), fator=1;
      function simular(){
        inConta.style.setProperty('--fill',((inConta.value-inConta.min)/(inConta.max-inConta.min)*100)+'%');
        var conta=+inConta.value;
        var tarifa=0.95;                       /* R$/kWh ilustrativo */
        var consumo=conta/tarifa;              /* kWh/mês estimado */
        var kwp=Math.max(1.6,consumo/128*fator);
        var paineis=Math.ceil(kwp*1000/550);
        var taxaMinima=85;
        var novaConta=Math.max(taxaMinima,conta*0.08);
        var economia=Math.max(0,conta-novaConta);
        var investimento=kwp*3900;
        var payback=economia>0?investimento/(economia*12):0;
        (root.querySelector('#out-conta') as any).textContent=fmt(conta)+'/mês';
        (root.querySelector('#out-economia') as any).textContent=fmt(economia)+'/mês';
        (root.querySelector('#out-anual') as any).textContent=
          'Cerca de '+fmt(economia*12)+' por ano de volta no seu bolso.';
        (root.querySelector('#out-paineis') as any).textContent=paineis+' painéis';
        (root.querySelector('#out-kwp') as any).textContent=kwp.toFixed(1).replace('.',',')+' kWp';
        (root.querySelector('#out-payback') as any).textContent=
          payback>0?payback.toFixed(1).replace('.',',')+' anos':'—';
        (root.querySelector('#bar-antes') as any).style.height='104px';
        (root.querySelector('#bar-depois') as any).style.height=
          Math.max(12,(novaConta/conta)*104)+'px';
      }
      inConta.addEventListener('input',simular);
      root.querySelectorAll('#tipo-chips .chip').forEach(function(chip: any){
        chip.addEventListener('click',function(){
          root.querySelectorAll('#tipo-chips .chip').forEach(function(c: any){c.classList.remove('active');});
          chip.classList.add('active');
          fator=parseFloat((chip as any).dataset.fator);
          var sel=(root.querySelector('#interesse') as any);
          if(sel) sel.value=chip.textContent.trim()==='Rural'?'Propriedade rural':chip.textContent.trim();
          simular();
        });
      });
      simular();

      root.querySelectorAll('form[data-lead]').forEach(function(form: any){
        form.addEventListener('submit',function(e: any){
          e.preventDefault();
          form.querySelector('.form-fields').style.display='none';
          form.querySelector('.success').style.display='block';
        });
      });
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
