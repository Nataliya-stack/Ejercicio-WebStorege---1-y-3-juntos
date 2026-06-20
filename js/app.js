// =========================================================================
// 1. ПОЛУЧЕНИЕ ВСЕХ СТРУКТУРНЫХ HTML-ЭЛЕМЕНТОВ СТРАНИЦЫ
// =========================================================================
const btnTema = document.getElementById('btn-tema'); // Находим кнопку смены темы и тег body на самом верху файла
const bodyElement = document.body;

const infoProgreso = document.getElementById('info-progreso'); //«Pregunta 1 de 20»      
const infoPuntos = document.getElementById('info-puntos'); //«15 pts»          
const textoPregunta = document.getElementById('texto-pregunta'); //сюда отправляется сам формулируемый текст вопроса      
const contenedorOpciones = document.getElementById('contenedor-opciones'); //это пустой div. В него JavaScript будет динамически добавлять блоки с варианты ответов.
const tarjetaTest = document.getElementById('tarjeta-test'); //два главных экрана. Во время игры карточка теста видима, а контейнер финала скрыт. В конце они меняются местами.              
const finalContainer = document.getElementById('resultado-final-container'); 

const btnRegresar = document.getElementById('btn-regresar');         
const btnVerificar = document.getElementById('btn-verificar');       
const btnSaltarLuego = document.getElementById('btn-poner-luego');   
const btnSaltarNunca = document.getElementById('btn-omitir-pregunta');   

const btnGlobalReiniciar = document.getElementById('btn-global-reiniciar'); 
const btnGlobalProgreso = document.getElementById('btn-global-progreso');   
const contenedorProgresoVivo = document.getElementById('contenedor-progreso-vivo'); 

// Элементы кастомного диалогового окна D'AMO
const modalAlerta = document.getElementById('custom-alert-modal');
const tituloAlerta = document.getElementById('custom-alert-titulo');
const mensajeAlerta = document.getElementById('custom-alert-mensaje');
const btnConfirmarAlerta = document.getElementById('custom-alert-confirm');
const btnCancelarAlerta = document.getElementById('custom-alert-cancel');
const boxJustificacionAlerta = document.getElementById('custom-alert-justificacion-box');

let preguntas = []; //наш главный рабочий массив. Изначально он пустой, но при старте приложения в него загрузятся все 20 вопросов.
let indiceActual = 0; //это указатель, на каком вопросе сейчас находится пользователь. Счёт начинается с нуля (0 — это 1-й вопрос, 1 — это 2-й и так далее).
const letrasOpciones = ['a.', 'b.', 'c.', 'd.']; // простой массив букв, чтобы автоматически подставлять их перед текстом каждого ответа.

const ejecutarGuardar = () => { //чтобы тест «не забывал» прогресс пользователя
    sessionStorage.setItem('test_preguntas', JSON.stringify(preguntas)); //JSON.stringify(preguntas) - массив превращает в текстовую строку, sessionStorage.setItem('test_preguntas', ...) — записывает эту строку в память под ключом 'test_preguntas'
};

// Стрелочная функция проверки памяти темы при загрузке страницы
const aplicarTemaAlIniciar = () => {
    const temaGuardado = localStorage.getItem('tema_cuestionario');
    
    if (temaGuardado === 'light') {
        bodyElement.classList.add('light-mode');
    } else {
        bodyElement.classList.remove('light-mode');
    }
};

// Стрелочная функция самого переключения по клику на кнопку
const clickCambiarTema = () => { // Встроенный метод toggle вешает или убирает класс .light-mode с тега <body>
    const esClaro = bodyElement.classList.toggle('light-mode');
        
    if (esClaro) { // Записываем результат в вечную память LocalStorage
        localStorage.setItem('tema_cuestionario', 'light');
    } else {
        localStorage.setItem('tema_cuestionario', 'dark');
    }
};

// ==========================================
// 2. ФУНКЦИЯ ВСТРОЕННОГО ДИАЛОГОВОГО ОКНА DIALOG
// ==========================================
const mostrarAlertaPersonalizada = (titulo, mensaje, justificacion = '') => {
    tituloAlerta.textContent = titulo;
    mensajeAlerta.innerHTML = mensaje; 

    // Управление блоком обоснования прямо здесь, в одну строчку
    boxJustificacionAlerta.textContent = justificacion; //If justificacion есть (не пустая строка), блок автоматически покажется, если пустая — автоматически скроется 
    boxJustificacionAlerta.classList.toggle('hidden', !justificacion);

    // Просто открываем окно встроенным методом браузера
    modalAlerta.showModal();
};

// =========================================================================
// 3. ФУНКЦИЯ ОТРИСОВКИ ТЕКУЩЕГО ВОПРОСА
// =========================================================================
const renderizar = () => {
    if (indiceActual < preguntas.length) { //Если вопросы ещё остались, Очищает старые и генерирует новые варианты ответов
        const pregunta = preguntas[indiceActual]; 
        
        btnVerificar.disabled = false; 
        btnRegresar.disabled = (indiceActual === 0); // блокируется, если пользователь находится на самом первом вопросе (indiceActual === 0).
        btnSaltarLuego.disabled = (preguntas.length - indiceActual === 1); // блокируется, если это самый последний вопрос в списке (так как пропускать дальше некуда).
        btnSaltarNunca.disabled = false;

        infoProgreso.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`; //Выводит счётчик вида: "Pregunta 3 de 10" (Вопрос 3 из 10).
        infoPuntos.textContent = `${pregunta.puntos || 0} pts`; //Показывает ценность вопроса в баллах (если баллы не указаны, выведет 0 pts).
        textoPregunta.textContent = `${indiceActual + 1}. ${pregunta.texto}`; //Выводит текст самого вопроса с его порядковым номером.

        contenedorOpciones.innerHTML = ''; // Очистка старых ответов

        if (pregunta.opciones && Array.isArray(pregunta.opciones)) { 
            pregunta.opciones.forEach((opcion, index) => { //Цикл перебирает все доступные варианты ответов для текущего вопроса:
                const letra = letrasOpciones[index] || ''; //Подставляет букву для ответа (например, A, B, C, D).
                const estaMarcado = pregunta.opcionSeleccionada === index ? 'checked' : ''; //Если пользователь уже выбирал этот ответ ранее, checked (будет отмечена).

                const divOpcion = document.createElement('div');
                divOpcion.className = "flex items-center gap-4 py-3 px-4 rounded-xl border border-main bg-info-box/20 hover:bg-btn-secondary transition-all group cursor-pointer text-stone-300";
                
                divOpcion.innerHTML = `
                    <span class="opcion-letra font-black w-5 text-base">${letra}</span>
                    <input type="radio" name="opcionTest" id="opcion-${index}" value="${index}" ${estaMarcado} class="w-4 h-4 text-white border-main bg-info-box focus:ring-white cursor-pointer accent-white">
                    <label for="opcion-${index}" class="text-base text-stone-300 group-hover:text-white cursor-pointer select-none font-medium transition-colors w-full"></label>
                `;

                divOpcion.querySelector('label').textContent = opcion;

                divOpcion.addEventListener('click', (e) => {
                    const input = divOpcion.querySelector('input');
                    if (e.target !== input) input.checked = true; //Клик по любому месту большой карточки автоматически выберет вариант
                });

                contenedorOpciones.appendChild(divOpcion); //Добавить созданный вариант ответа (карточку с кнопкой и текстом) внутрь главного контейнера на веб-странице
            });
        }
    } else {
        tarjetaTest.classList.add('hidden'); 
        mostrarResultadoFinal();
    }
};

// =========================================================================
// 4. ЛОГИКА ОБРАБОТЧИКОВ ИГРОВЫХ КНОПОК
// =========================================================================
const regresarPregunta = () => { //Возвращает пользователя к предыдущему вопросу и стирает его прошлый ответ
    if (indiceActual > 0) { //проверяет, что пользователь находится не на первом вопросе.
        indiceActual--;
        if (preguntas[indiceActual]) {
            preguntas[indiceActual].opcionSeleccionada = null; //обнуляется выбранный вариант
            preguntas[indiceActual].puntosAsignados = 0; //обнуляется очки
        }
        ejecutarGuardar(); //сохраняется в память 
        renderizar(); //экран обновляется
    }
};

const saltarLuego = () => { //Пропустить и вернуться позже
    if (preguntas[indiceActual]) {
        const preguntaActual = preguntas.splice(indiceActual, 1)[0];  //вырезает текущий вопрос из его текущего места в массиве preguntas, Метод .splice() возвращает массив из одного элемента, и с помощью [0] мы забираем сам этот вопрос.
        preguntas.push(preguntaActual); //добавляет этот вырезанный вопрос в конец массива.
        ejecutarGuardar();
        renderizar();
    }
};

const saltarDefinitivo = () => { //Пропустить навсегда
    if (preguntas[indiceActual]) {
        preguntas[indiceActual].opcionSeleccionada = -1; //означающее, что ответа нет (вопрос пропущен).
        preguntas[indiceActual].puntosAsignados = 0; //за этот вопрос начисляется 0 баллов    
        indiceActual++; //сразу переходит к следующему вопросу.
        ejecutarGuardar();
        renderizar();
    }
};

const reiniciarTest = () => {// Перезапустить тест, при сбросе нам нужна кнопка отмены — показываем её
    btnCancelarAlerta.classList.remove('hidden'); //делает видимой кнопку «Отмена» в окне предупреждения (чтобы пользователь мог передумать)

    // Запоминаем действие сброса памяти, записывает в память модального окна 
    modalAlerta.accionAlCerrar = () => { // Если пользователь подтвердит сброс, сработает этот код: очистится локальное хранилище (sessionStorage.clear()) и страница обновится с нуля (location.reload()
        sessionStorage.clear();
        location.reload();
    };

    mostrarAlertaPersonalizada("¿Reiniciar prueba?", "¿Seguro que quieres borrar toda la sesión?");
};

const verProgresoActual = () => { //Посмотреть текущий прогресс, работает с копией данных, внизу окно
    const datosGuardados = sessionStorage.getItem('test_preguntas');
    const datosMemoria = datosGuardados ? JSON.parse(datosGuardados) : JSON.parse(JSON.stringify(preguntas));
    
    let htmlLive = '<h4 class="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 border-b border-main pb-2">Estado de la Sesión:</h4><div class="flex flex-wrap gap-2 text-center text-xs font-bold">';
    
    datosMemoria.forEach((p, index) => {
        let colorBg = "bg-info-box text-stone-500 border border-main"; //Вопрос еще не отвечен (null)
        if (p.opcionSeleccionada !== null && p.opcionSeleccionada !== -1) { //На вопрос успешно дан ответ
            colorBg = "bg-emerald-950/60 text-emerald-400 border border-emerald-800/80"; 
        } else if (p.opcionSeleccionada === -1) { //Вопрос был окончательно пропущен 
            colorBg = "bg-rose-950/60 text-rose-400 border border-rose-800/80"; 
        }
        htmlLive += `<div class="px-3 py-1.5 rounded-lg ${colorBg}">P${index + 1}</div>`; 
    });
    
    htmlLive += '</div>'; //htmlLive вставляется в блок contenedorProgresoVivo, а метод .classList.toggle('hidden') переключает видимость этого блока (показывает, если был скрыт, и скрывает, если был открыт).
    contenedorProgresoVivo.innerHTML = htmlLive;
    contenedorProgresoVivo.classList.toggle('hidden'); 
};

// =========================================================================
// 5. ЛОГИКА ПРОВЕРКИ ВЫБРАННОГО ВАРИАНТА ОТВЕТА
// =========================================================================
const verificarRespuesta = () => { //проверку ответа пользователя, начисление баллов, вывод модального окна с результатом и переход к следующему вопросу.
    const opcionesNode = document.getElementsByName('opcionTest'); //Поиск выбранного ответа
    let seleccionada = null;
    
    for (let i = 0; i < opcionesNode.length; i++) {
        if (opcionesNode[i].checked) { 
            seleccionada = parseInt(opcionesNode[i].value); 
            break; 
        }
    }

    if (seleccionada === null) { 
        mostrarAlertaPersonalizada("Atención", "Por favor, selecciona una opción para continuar."); 
        return; 
    }

    const pregunta = preguntas[indiceActual]; //Проверка правильности и начисление баллов
    let esCorrecta = false;
    
    if (pregunta && typeof pregunta.evaluarRespuesta === 'function') { //проверка ответа
        esCorrecta = pregunta.evaluarRespuesta(seleccionada);
    } else {
        esCorrecta = (seleccionada === pregunta.opcionCorrecta); //сравнивает ответ с правильным
        pregunta.opcionSeleccionada = seleccionada; //записывает баллы если правильно 
        pregunta.puntosAsignados = esCorrecta ? pregunta.puntos : 0; ////записывает 0 если не правильно
    }

    let tituloText = "";
    let mensajeText = "";

    if (esCorrecta) {
        tituloText = "¡Respuesta Correcta! 🎉";
        mensajeText = `Has sumado <span class="font-black text-stone-300 bg-info-box px-2 py-0.5 rounded border border-main">${pregunta.puntos}</span> puntos.`;
    } else {
        tituloText = "Respuesta Incorrecta ❌";
        const textoCorrecto = pregunta.opciones[pregunta.opcionCorrecta] || '';
        mensajeText = `0 puntos. La correcta era: <span class="font-bold text-red-400 bg-info-box px-2 py-0.5 rounded border border-main">${letrasOpciones[pregunta.opcionCorrecta]} ${textoCorrecto}</span>.`;
    }

    ejecutarGuardar(); //Сохранение в памяти и блокировка кнопки
    btnVerificar.disabled = true;

    modalAlerta.accionAlCerrar = () => { // Настройка модального окна и переход дальше
        indiceActual++; //как только окно закроется, индекс текущего вопроса увеличится на единицу (indiceActual++)
        renderizar(); //окно обновиться
    }; 
              
    btnCancelarAlerta.classList.add('hidden'); // Кнопку отмены скрываем системно через HTML или здесь в одну строку 
    
    mostrarAlertaPersonalizada(tituloText, mensajeText, pregunta.justificacion); //Вызываем окно раз, передавая заголовок, текст и обоснование
};

// =========================================================================
// 6. ГЕНЕРАЦИЯ И ВЫВОД ЭКРАНА С ФИНАЛЬНЫМИ РЕЗУЛЬТАТАМИ ТЕСТА
// =========================================================================
const mostrarResultadoFinal = () => { //генерацию и отображение финального экрана с результатами всего теста...
    const datosFinales = JSON.parse(sessionStorage.getItem('test_preguntas')) || preguntas; 
    let totalPuntos = 0, 
        maxPuntos = 0; 
    
    finalContainer.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = "space-y-6 animate-fade-in";
    
    const tituloFinal = document.createElement('h2');
    tituloFinal.className = "text-2xl font-bold border-b border-main pb-4";
    tituloFinal.textContent = "Resultados Finales";
    wrapper.appendChild(tituloFinal);

    datosFinales.forEach((p, index) => { 
        totalPuntos += p.puntosAsignados || 0; 
        maxPuntos += p.puntos || 0;
        
        const esCorrecta = (p.puntosAsignados || 0) > 0; 
        let claseBadge = esCorrecta ? 'bg-[#2d1118] text-white border-emerald-800/50' : 'bg-stone-400 text-[stone-400] border-rose-800/50';
        let textoBadge = esCorrecta ? 'Correcta' : 'Incorrecta';
        
        if (p.opcionSeleccionada === -1) { 
            claseBadge = 'bg-info-box text-stone-400 border-main';
            textoBadge = 'Saltada';
        }

        const textoSeleccion = p.opciones && p.opciones[p.opcionSeleccionada] !== undefined  
            ? p.opciones[p.opcionSeleccionada] 
            : 'Ninguna (Saltada)';

        const card = document.createElement('div'); 
        card.className = "p-5 bg-info-box/40 rounded-xl border border-main space-y-3 shadow-inner";
        
        card.innerHTML = `
            <div class="flex justify-between items-start gap-4 mb-2">
                <p class="font-bold">${index + 1}. ${p.texto}</p>
                <span class="text-xs uppercase tracking-wider font-black px-3 py-1 rounded-lg border ${claseBadge}">${textoBadge}</span>
            </div>
            <div class="text-sm">
                <strong>Tu selección:</strong> ${textoSeleccion}
            </div>
            <div class="text-sm">
                <strong>Puntos:</strong> <span class="${esCorrecta ? 'text-[#2d1118]' : 'text-rose-400'} font-bold">${p.puntosAsignados || 0}</span> / ${p.puntos || 0}
            </div>
            <div class="text-xs bg-info-box/80 p-4 rounded-lg border border-main text-stone-400 italic mt-3 leading-relaxed">
                <strong class="not-italic block mb-1 uppercase tracking-wider text-[10px]">Justificación:</strong> ${p.justificacion || 'No disponible.'}
            </div>
        `;
        wrapper.appendChild(card);
    });

        const footerResultados = document.createElement('div'); 
    footerResultados.className = "bg-info-box border border-main p-6 rounded-xl flex justify-between items-center mt-6 shadow-inner light-mode:text-indigo-950";
    
    footerResultados.innerHTML = `
        <div>
            <p class="text-xs font-bold uppercase tracking-wider text-stone-300 light-mode:text-rose-900/60 mb-1">Puntaje Total</p>
            <p class="text-3xl font-black text-white light-mode:text-stone-300">${totalPuntos} <span class="text-lg font-normal text-stone-300 light-mode:text-rose-900/40">/ ${maxPuntos} pts</span></p>
        </div>
        <button id="btn-final-reiniciar" class="bg-stone-300 text-[#4d1f2b] font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition cursor-pointer shadow-md">
            Reiniciar Test
        </button>
    `;
    
    wrapper.appendChild(footerResultados); 
    finalContainer.appendChild(wrapper);
    finalContainer.classList.remove('hidden');

    document.getElementById('btn-final-reiniciar').addEventListener('click', reiniciarTest);
};

// =========================================================================
// 7. СТАРТОВАЯ ФУНКЦИЯ ЗАПУСКА ПРИЛОЖЕНИЯ
// =========================================================================
const iniciarApp = () => { 
    // Привязываем события ко всем кнопкам при старте приложения
    btnGlobalReiniciar.addEventListener('click', reiniciarTest);
    btnGlobalProgreso.addEventListener('click', verProgresoActual);
    btnRegresar.addEventListener('click', regresarPregunta);
    btnVerificar.addEventListener('click', verificarRespuesta);
    btnSaltarLuego.addEventListener('click', saltarLuego);
    btnSaltarNunca.addEventListener('click', saltarDefinitivo);
    btnTema.addEventListener('click', clickCambiarTema);

    aplicarTemaAlIniciar();

    const datosGuardados = sessionStorage.getItem('test_preguntas'); 
    
    if (datosGuardados) { 
        const arrayRaw = JSON.parse(datosGuardados); 
        
        if (typeof Pregunta !== 'undefined' && typeof Pregunta.fromJSON === 'function') { 
            preguntas = arrayRaw.map(obj => Pregunta.fromJSON(obj));
        } else {
            preguntas = arrayRaw;
        }
        
        indiceActual = preguntas.findIndex(p => p.opcionSeleccionada === null); 
        if (indiceActual === -1) {
            indiceActual = preguntas.length;
        }
    } else { 
        if (typeof preguntasIniciales !== 'undefined') { 
            preguntas = preguntasIniciales;
        } else {
            preguntas = []; 
        }
        ejecutarGuardar(); 
    }
    
    modalAlerta.addEventListener('close', () => { 
        if (modalAlerta.returnValue === 'confirm') { 
            if (typeof modalAlerta.accionAlCerrar === 'function') { 
                modalAlerta.accionAlCerrar();
            }
        }
        modalAlerta.accionAlCerrar = null;
    });

    tarjetaTest.classList.remove('hidden'); 
    finalContainer.classList.add('hidden');
    renderizar(); 
};

// Самый последний запуск приложения в файле
iniciarApp();
