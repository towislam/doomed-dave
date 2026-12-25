import math
K="#1C1B22"
def svg(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><g stroke-linecap="round" stroke-linejoin="round">{b}</g></svg>'
def eye(x,y,r,px,py,pr,w=26): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{K}" stroke-width="{w}"/><circle cx="{px}" cy="{py}" r="{pr}" fill="{K}"/>'
def line(d,w): return f'<path d="{d}" fill="none" stroke="{K}" stroke-width="{w}"/>'
hair=lambda w:line("M480 250C470 180 430 140 380 130M540 240C545 170 535 120 562 78M600 250C618 185 655 155 712 152",w)
def drop(x,y,s): return f'<path transform="translate({x} {y}) scale({s})" d="M0 -60C36 -14 46 8 38 32C26 60 -26 60 -38 32C-46 8 -36 -14 0 -60Z" fill="#35A7F2" stroke="{K}" stroke-width="18"/>'
# 1: close-up, gritted teeth
teeth=''.join(f'M{x} 700V822' for x in (420,480,540,600,660))
o1=svg(f'<rect width="1080" height="1080" fill="#FF5B3A"/>{hair(34)}<ellipse cx="540" cy="590" rx="370" ry="352" fill="#fff" stroke="{K}" stroke-width="42"/>'
 +line("M296 408L420 350M784 408L660 350",32)+eye(410,540,118,410,540,24,30)+eye(674,540,98,674,540,22,30)
 +f'<rect x="352" y="700" width="376" height="122" rx="56" fill="#fff" stroke="{K}" stroke-width="28"/><path d="M366 761H714{teeth}" fill="none" stroke="{K}" stroke-width="16"/>'+drop(880,330,1.5))
# 2: inside a shark's mouth
def ring(a0,a1,n,rx,ry,L):
    p=''
    for i in range(n):
        a=math.radians(a0+(a1-a0)*i/n);b=math.radians(a0+(a1-a0)*(i+1)/n);m=(a+b)/2
        f=lambda t,k:(540+rx*k*math.cos(t),560+ry*k*math.sin(t))
        (x1,y1),(x2,y2),(x3,y3)=f(a,1.0),f(m,1-L),f(b,1.0)
        p+=f'M{x1:.0f} {y1:.0f}L{x2:.0f} {y2:.0f}L{x3:.0f} {y3:.0f}Z'
    return f'<path d="{p}" fill="#fff" stroke="{K}" stroke-width="20"/>'
o2=svg(f'<rect width="1080" height="1080" fill="#2F8FB8"/><ellipse cx="540" cy="560" rx="452" ry="440" fill="#8E1B2C" stroke="{K}" stroke-width="40"/>'
 +'<g transform="translate(540 590) scale(.74) translate(-540 -560)">'+hair(38)+f'<ellipse cx="540" cy="560" rx="330" ry="312" fill="#fff" stroke="{K}" stroke-width="44"/>'
 +line("M320 400L440 348M760 400L640 348",34)+eye(424,510,104,440,470,34,30)+eye(660,510,88,672,474,30,30)
 +f'<path d="M424 730C460 660 620 660 656 730C660 800 610 818 540 818C470 818 420 800 424 730Z" fill="{K}"/><path d="M478 798C500 764 580 764 602 798C580 810 500 810 478 798Z" fill="#F0322B"/></g>'
 +ring(195,345,7,452,440,.34)+ring(20,160,7,452,440,.27))
# 3: half Dave, half skull
o3=svg(f'<clipPath id="l"><rect width="540" height="1080"/></clipPath><clipPath id="r"><rect x="540" width="540" height="1080"/></clipPath><rect width="540" height="1080" fill="#FFC81E"/><rect x="540" width="540" height="1080" fill="#5B3FD6"/>'
 +'<g clip-path="url(#l)">'+hair(34)+f'<ellipse cx="540" cy="570" rx="350" ry="340" fill="#fff" stroke="{K}" stroke-width="42"/>'
 +line("M300 410L420 356",32)+eye(396,540,106,424,520,32,30)+f'<path d="M400 780C440 700 640 700 680 780C660 822 420 822 400 780Z" fill="{K}"/></g>'
 +f'<g clip-path="url(#r)"><path d="M540 230C760 230 890 370 890 550C890 650 850 710 780 740V850Q780 890 740 890H540Z" fill="#F4EFE2" stroke="{K}" stroke-width="42"/><circle cx="694" cy="550" r="98" fill="{K}"/><path d="M540 640L580 710H540Z" fill="{K}" stroke="{K}" stroke-width="14"/>'
 +line("M620 790V880M700 790V880M540 790H770",24)+f'</g><path d="M540 226V894" stroke="{K}" stroke-width="22"/>'+drop(150,420,1.3))
for i,o in enumerate((o1,o2,o3),1): open(f'option-{i}.svg','w').write(o)
