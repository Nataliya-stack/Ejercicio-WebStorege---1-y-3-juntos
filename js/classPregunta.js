// Класс Pregunta — чистая модель данных. Полностью независим от DOM/HTML.
class Pregunta {
    constructor(texto, opciones, opcionCorrecta, puntos, justificacion) {
        this.texto = texto;                   // хранит сам формулировку вопроса (строка).
        this.opciones = opciones;             // массив, содержащий ровно 4 варианта ответа.
        this.opcionCorrecta = opcionCorrecta; // число (индекс от 0 до 3), указывающее, какой из вариантов правильный.
        this.opcionSeleccionada = null;       // изначально равен null. Когда пользователь делает выбор, сюда записывается индекс его ответа.
        this.puntos = puntos;                 // максимальный балл, который можно получить за этот вопрос (например, 10, 15 или 20).
        this.puntosAsignados = 0;             // набранный балл за этот вопрос, изначально 0. Если пользователь отвечает верно, программа перезаписывает сюда значение из this.puntos.
        this.justificacion = justificacion;   // подробный текст, объясняющий, почему именно этот вариант является верным. Он будет выводиться в модальном окне Flowbite.
    }

    // Чистая функция проверки: только считает баллы внутри объекта, не меняя HTML
    evaluarRespuesta(indiceSeleccionado) {
        this.opcionSeleccionada = indiceSeleccionado;
        if (indiceSeleccionado === this.opcionCorrecta) {
            this.puntosAsignados = this.puntos;
        } else {
            this.puntosAsignados = 0;
        }
        return this.puntosAsignados > 0; // Возвращает true (если правильно) или false
    }

    // Метод для получения экземпляра класса из Session Storage
    static fromJSON(json) { //возьми ту коробку с данными, которую мы назвали в скобках (json), загляни внутрь неё и найди там свойство opcionSeleccionada.
        const instancia = new Pregunta (//создаем временную переменную instancia (это «заготовка» нашего вопроса).
            json.texto, 
            json.opciones, 
            json.opcionCorrecta, 
            json.puntos, 
            json.justificacion
        );
        instancia.opcionSeleccionada = json.opcionSeleccionada; //извлекаем из памяти сохраненный выбор пользователя и записываем его в эту заготовку (instancia.opcionSeleccionada = json.opcionSeleccionada).
        instancia.puntosAsignados = json.puntosAsignados; //извлекаем уже начисленные баллы (instancia.puntosAsignados = json.puntosAsignados).
        return instancia; //и только теперь, когда объект полностью восстановлен до его прежнего «живого» состояния, мы возвращаем его через return instancia.
    }
}
