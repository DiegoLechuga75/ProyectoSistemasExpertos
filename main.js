//Datos de la app
const AppData = {
    // Datos de ejercicios por grupo muscular
    exercises: {
        pecho: ['Press de banca con barra', 'Press inclinado con mancuernas', 'Aperturas en polea'],
        espalda: ['Dominadas', 'Remo con barra', 'Jalón al pecho'],
        hombro: ['Press militar', 'Elevaciones laterales', 'Face pulls'],
        bicep: ['Curl de bíceps con barra', 'Curl martillo', 'Curl concentrado'],
        tricep: ['Fondos en paralelas', 'Extensión de tríceps en polea', 'Press cerrado'],
        cuadriceps: ['Sentadillas', 'Prensa de piernas', 'Extensiones de cuadríceps'],
        femoral: ['Peso muerto rumano', 'Curl femoral acostado', 'Buenos días'],
        gemelos: ['Elevación de talones de pie', 'Elevación de talones sentado']
    },

    // Planes de entrenamiento por días
    trainingSplits: {
        '2': 'Entrenamiento de cuerpo completo ambos días',
        '3': 'Push/Pull/Legs o Cuerpo Completo',
        '4': 'Upper/Lower split (2 días superiores, 2 días inferiores)',
        '5': 'Push/Pull/Legs/Upper/Lower o Bro Split',
        '6': 'Push/Pull/Legs repetido o especialización por grupo muscular'
    },

    // Volúmenes de entrenamiento por nivel de experiencia
    trainingVolumes: {
        principiante: '10-12 series por grupo muscular por semana',
        intermedio: '12-18 series por grupo muscular por semana',
        avanzado: '15-20+ series por grupo muscular por semana'
    },

    // Enfoques de aprendizaje
    learningFocus: {
        principiante: 'Técnica adecuada en ejercicios compuestos, consistencia y recuperación.',
        intermedio: 'Periodización, manejo del volumen y intensidad, y nutrición avanzada.',
        avanzado: 'Técnicas de intensificación, individualización completa y manejo de fatiga.'
    },

    // Multiplicadores de actividad para cálculo de calorías
    activityMultipliers: {
        'ligera': 1.2,
        'media': 1.375,
        'alta': 1.55
    },

    // Recomendaciones de alimentos
    foodRecommendations: {
        "bajar grasa": [
            "Pechuga de pollo o pavo",
            "Pescados como salmón o atún",
            "Quinoa y avena"
        ],
        "ganar músculo": [
            "Huevos enteros",
            "Pechuga de pollo o pavo",
            "Pescados como salmón o atún",
            "Frutos secos y aguacate"
        ],
        "mantenerse": [
            "Quinoa y avena",
            "Frutos secos y aguacate",
            "Pescados como salmón o atún"
        ]
    },

    // Recursos de aprendizaje recomendados
    resourceRecommendations: {
        "principiante": [
            "Videos sobre técnica de ejercicios básicos",
            "Guías de nutrición para hipertrofia"
        ],
        "intermedio": [
            "Videos sobre técnica de ejercicios básicos",
            "Artículos sobre periodización del entrenamiento",
            "Guías de nutrición para hipertrofia"
        ],
        "avanzado": [
            "Artículos sobre periodización del entrenamiento",
            "Guías de nutrición para hipertrofia"
        ]
    },

};

//Logica de Calculos
const FitnessCalculator = {
    // Calcular calorías basadas en datos del usuario
    calculateCalories: function (data) {
        let baseCalories = 10 * parseInt(data.weight) + 6.25 * parseInt(data.height) - 5 * parseInt(data.age) + 5;

        // Ajustar según actividad
        baseCalories *= AppData.activityMultipliers[data.activity] || 1.2;

        // Ajustar según objetivo
        if (data.goal === 'ganar músculo') {
            baseCalories += 300;
        } else if (data.goal === 'bajar grasa') {
            baseCalories -= 500;
        }

        return Math.round(baseCalories);
    },

    // Calcular proteínas necesarias
    calculateProtein: function (data) {
        const proteinPerKg = data.goal === 'bajar grasa' ? 2.2 : 1.8;
        return Math.round(data.weight * proteinPerKg);
    },

    // Calcular carbohidratos necesarios
    calculateCarbs: function (data) {
        const calories = this.calculateCalories(data);
        const proteinCalories = this.calculateProtein(data) * 4;
        const fatCalories = this.calculateFats(data) * 9;
        const carbCalories = calories - proteinCalories - fatCalories;
        return Math.round(carbCalories / 4);
    },

    // Calcular grasas necesarias
    calculateFats: function (data) {
        const calories = this.calculateCalories(data);
        return Math.round((calories * 0.25) / 9);
    }
};

//Motor de recomendaciones
const RecommendationEngine = {
    // Obtener plan de entrenamiento según días y experiencia
    getTrainingSplit: function (days, experience) {
        let split = AppData.trainingSplits[days] || 'Cuerpo completo';

        if (experience === 'principiante') {
            split += '. Enfócate en ejercicios compuestos y técnica adecuada.';
        } else if (experience === 'intermedio') {
            split += '. Puedes incorporar más volumen y ejercicios de aislamiento.';
        } else {
            split += '. Considera técnicas de intensificación y periodización.';
        }

        return split;
    },

    // Obtener volumen de entrenamiento recomendado
    getTrainingVolume: function (experience, days) {
        let volume = AppData.trainingVolumes[experience] || '10-12 series por grupo muscular por semana';

        // Ajustar según días de entrenamiento
        if (days <= 3) {
            volume += ' distribuido en menos sesiones con mayor volumen por sesión.';
        } else {
            volume += ' distribuido en más sesiones con volumen moderado por sesión.';
        }

        return volume;
    },

    // Obtener ejercicios específicos para músculos seleccionados
    getSpecificExercises: function (muscles) {
        let html = '<ul class="list-disc pl-5">';
        muscles.forEach(muscle => {
            if (AppData.exercises[muscle]) {
                html += `<li><strong>${muscle.charAt(0).toUpperCase() + muscle.slice(1)}:</strong> ${AppData.exercises[muscle].join(', ')}</li>`;
            }
        });
        html += '</ul>';

        return html;
    },

    // Obtener consejos adicionales según experiencia y objetivo
    getTrainingTips: function (experience, goal) {
        const tips = {
            principiante: 'No te preocupes por los detalles avanzados, la consistencia es clave.',
            avanzado: 'Considera incorporar técnicas como dropsets, rest-pause o entrenamiento en cluster.'
        };

        let goalTip = '';
        if (goal === 'ganar músculo') {
            goalTip = 'Asegúrate de mantener un superávit calórico moderado y prioriza el progreso en ejercicios compuestos.';
        } else if (goal === 'bajar grasa') {
            goalTip = 'Mantén un alto consumo de proteínas para preservar masa muscular durante el déficit calórico.';
        } else {
            goalTip = 'Enfócate en mantener la fuerza y realizar ejercicio para beneficios de salud.';
        }

        return goalTip + ' ' + (tips[experience] || '');
    }
};

//Manejo de la Interfaz de Usuario
const FormManager = {
    // Propiedades de la clase
    steps: null,
    totalSteps: 0,
    currentStep: 0,
    formSection: null,
    resultsSection: null,
    backToFormButton: null,
    nextButtons: null,
    prevButtons: null,
    progressBar: null,
    currentStepSpan: null,
    step4: null,
    experienceInputs: null,

    // Inicializar el manager del formulario
    init: function () {
        this.steps = document.querySelectorAll('.step');
        this.totalSteps = this.steps.length;

        this.formSection = document.getElementById('form-section');
        this.resultsSection = document.getElementById('results-section');
        this.backToFormButton = document.getElementById('back-to-form');

        this.nextButtons = document.querySelectorAll('.next-step');
        this.prevButtons = document.querySelectorAll('.prev-step');

        this.progressBar = document.getElementById('progress-bar');
        this.currentStepSpan = document.getElementById('current-step');

        this.step4 = document.getElementById('step-4');
        this.experienceInputs = document.querySelectorAll('input[name="experience"]');

        this.updateProgressBar();
        this.setupEventListeners();
    },

    // Configurar todos los event listeners
    setupEventListeners: function () {
        // Manejar botones "Siguiente"
        this.nextButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (this.validateStep(this.currentStep)) {
                    this.goToStep(this.currentStep + 1);
                }
            });
        });

        // Manejar botones "Anterior"
        this.prevButtons.forEach(button => {
            button.addEventListener('click', () => {
                const selectedExperience = document.querySelector('input[name="experience"]:checked');
                if (selectedExperience.value === 'principiante') {
                    this.goToStep(2);
                } else {
                    this.goToStep(this.currentStep - 1);
                }
            });
        });

        // Controlar la visibilidad del paso 4 según la experiencia
        this.experienceInputs.forEach(input => {
            input.addEventListener('change', () => {
                this.updateStep4Visibility();
            });
        });

        // Manejar el botón para volver al formulario
        this.backToFormButton.addEventListener('click', () => {
            this.resetForm();
        });

        // Manejar el envío del formulario
        document.getElementById('recommendation-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
    },

    // Navegar entre pasos del formulario
    goToStep: function (stepIndex) {
        // Validar que el paso esté dentro de los límites
        if (stepIndex < 0 || stepIndex >= this.totalSteps) return;

        // Ocultar el paso actual
        this.steps[this.currentStep].classList.remove('active');

        // Mostrar el nuevo paso
        this.steps[stepIndex].classList.add('active');

        // Actualizar el paso actual
        this.currentStep = stepIndex;

        // Actualizar la barra de progreso
        this.updateProgressBar();

        // Actualizar la visibilidad del paso 4 si es necesario
        if (stepIndex === 3) {
            this.updateStep4Visibility();
        }
    },

    // Actualizar la barra de progreso
    updateProgressBar: function () {
        const progressPercentage = ((this.currentStep + 1) / this.totalSteps) * 100;
        this.progressBar.style.width = `${progressPercentage}%`;
        this.currentStepSpan.textContent = this.currentStep + 1;
    },

    // Validar los campos requeridos del paso actual
    validateStep: function (stepIndex) {
        const currentStepElement = this.steps[stepIndex];
        const requiredInputs = currentStepElement.querySelectorAll('[required]');

        for (let input of requiredInputs) {
            if (!input.value && !input.checked) {
                // Encontrar el primer campo no válido
                input.focus();

                // Agregar clase de error
                input.classList.add('border-red-500');

                // Remover la clase de error después de un tiempo
                setTimeout(() => {
                    input.classList.remove('border-red-500');
                }, 3000);

                return false;
            }
        }

        return true;
    },

    // Actualizar la visibilidad del paso 4 según la experiencia seleccionada
    updateStep4Visibility: function () {
        const selectedExperience = document.querySelector('input[name="experience"]:checked');

        if (this.currentStep === 3 && selectedExperience.value === 'principiante') {
            this.goToStep(4);
        }
    },

    // Manejar el envío del formulario
    handleFormSubmit: function () {
        // Obtener datos del formulario
        const formData = new FormData(document.getElementById('recommendation-form'));
        const data = {};
        for (let [key, value] of formData.entries()) {
            if (key === 'specific_muscle') {
                if (!data[key]) data[key] = [];
                data[key].push(value);
            } else {
                data[key] = value;
            }
        }

        // Generar recomendaciones basadas en los datos
        this.generateRecommendations(data);

        // Ocultar formulario y mostrar resultados
        this.formSection.style.display = 'none';
        this.resultsSection.style.display = 'block';

        // Desplazarse a la sección de resultados
        this.resultsSection.scrollIntoView({ behavior: 'smooth' });
    },

    // Reiniciar el formulario a su estado inicial
    resetForm: function () {
        this.formSection.style.display = 'block';
        this.resultsSection.style.display = 'none';
        document.getElementById('recommendation-form').reset();
        this.goToStep(0);
    },

    // Generar todas las recomendaciones basadas en los datos del usuario
    generateRecommendations: function (data) {
        const selectedExperience = document.querySelector('input[name="experience"]:checked');
        console.log(selectedExperience.value);
        

        // Recomendaciones de alimentación
        document.getElementById('calories-recommendation').textContent =
            `Aproximadamente ${FitnessCalculator.calculateCalories(data)} calorías diarias`;

        document.getElementById('macros-recommendation').textContent =
            `Proteínas: ${FitnessCalculator.calculateProtein(data)}g, Carbohidratos: ${FitnessCalculator.calculateCarbs(data)}g, Grasas: ${FitnessCalculator.calculateFats(data)}g`;

        document.getElementById('foods-recommendation').innerHTML =
            AppData.foodRecommendations[data.goal].map(food => `<li>${food}</li>`).join('');

        // Recomendaciones de entrenamiento
        document.getElementById('splits-recommendation').textContent =
            RecommendationEngine.getTrainingSplit(data.training_days, data.experience);

        document.getElementById('volume-recommendation').textContent =
            RecommendationEngine.getTrainingVolume(data.experience, data.training_days);

        // Ejercicios específicos si se seleccionó un músculo
        if (data.specific_muscle && data.specific_muscle.length > 0) {
            document.getElementById('specific-muscle-recommendation').innerHTML =
                RecommendationEngine.getSpecificExercises(data.specific_muscle);
        } else {
            document.getElementById('specific-muscle-section').style.display = 'none';
        }

        // Recomendaciones de aprendizaje
        document.getElementById('focus-recommendation').textContent =
            AppData.learningFocus[data.experience] || 'Técnica adecuada y consistencia en el entrenamiento.';

        document.getElementById('resources-recommendation').innerHTML =
            AppData.resourceRecommendations[selectedExperience.value].map(resource => `<li>${resource}</li>`).join('');

        document.getElementById('tips-recommendation').textContent =
            RecommendationEngine.getTrainingTips(data.experience, data.goal);
    }
};

// =============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// =============================================

document.addEventListener('DOMContentLoaded', function () {
    FormManager.init();
});