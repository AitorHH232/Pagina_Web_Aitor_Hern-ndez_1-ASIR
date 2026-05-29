             function fprincipio(){
                window.scrollTo({
                    top: 0,
                    behavior: "smooth" 
                });
            }
            function fmoddia(){
                document.getElementById('estilos').href = '../Css/CSS_General.css'
            }
            function fmodnoche(){
                document.getElementById('estilos').href = '../Css/CSS_General_Noche.css'
            }
            window.addEventListener('load', function(){
                let modoGuardado = localStorage.getItem('modo_pagina');
                if (modoGuardado === 'noche'){
                    document.getElementById('estilos').href = '../Css/CSS_General_Noche.css';
                } else {
                    document.getElementById('estilos').href = '../Css/CSS_General.css';
                }
            });