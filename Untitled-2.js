// =========================================================
// 1. BASE DE DATOS CENTRALIZADA Y SEGURIDAD
// =========================================================
let configNegocio = {
    nombre: "ORDERFLOW PRO",
    telefono: "3510000000",
    direccion: "José Podestá 4100, Córdoba",
    logoBase64: null
};

// Base de Personal (Solo Nombre y Comisión)
let listaVendedores = [
    { id: "V1", nombre: "Administrador", comision: 0 },
    { id: "V2", nombre: "Juan", comision: 3 },
    { id: "V3", nombre: "María", comision: 5 }
];

let catalogoProductos = [
    { id: "P1", nombre: "Remera Algodón", costo: 8000, precio: 12000, variedades: ["Talle S", "Talle M", "Talle L"] },
    { id: "P2", nombre: "Pantalón Denim", costo: 18000, precio: 28000, variedades: ["Azul", "Negro"] },
    { id: "P3", nombre: "Buzo Oversize", costo: 15000, precio: 22500, variedades: ["Gris", "Negro"] },
    { id: "P4", nombre: "Gorra Urbana", costo: 4000, precio: 6500, variedades: ["Blanca", "Negra"] },
    { id: "P5", nombre: "Zapatillas Running", costo: 45000, precio: 70000, variedades: ["40", "41", "42"] }
];

let listaClientes = [
    { negocio: "Zeta Kioscos", responsable: "Marcos Zeta", direccion: "Bv. San Juan 500", barrio: "Centro", horarios: "08:00 a 14:00", vendedor: "Juan", cumpleanos: "10-22", ultimaFechaStr: "15/06/2026", ultimaFechaTimestamp: new Date(2026, 5, 15).getTime(), fecha_alta: "15/03/2024", contacto: "5493515555555", dias_credito: 7 },
    { negocio: "Anahí Alimentos", responsable: "Anahí Lopez", direccion: "Rafael Nuñez 3200", barrio: "Cerro", horarios: "09:00 a 18:00", vendedor: "María", cumpleanos: "06-15", ultimaFechaStr: "15/06/2026", ultimaFechaTimestamp: new Date(2026, 5, 15).getTime(), fecha_alta: "01/01/2025", contacto: "5493513334444", dias_credito: 14 },
    { negocio: "Supermercado Sol", responsable: "Carlos Menem", direccion: "Av. Colón 1200", barrio: "Alberdi", horarios: "08:00 a 20:00", vendedor: "Administrador", cumpleanos: "01-10", ultimaFechaStr: "14/06/2026", ultimaFechaTimestamp: new Date(2026, 5, 14).getTime(), fecha_alta: "10/02/2025", contacto: "5493511112222", dias_credito: 7 },
    { negocio: "Kiosco El Pela", responsable: "Pelado Gomez", direccion: "Ruta 20 Km 5", barrio: "San Roque", horarios: "Abierto 24hs", vendedor: "Juan", cumpleanos: "08-08", ultimaFechaStr: "01/06/2026", ultimaFechaTimestamp: new Date(2026, 5, 1).getTime(), fecha_alta: "05/05/2026", contacto: "5493518889999", dias_credito: 21 }
];

let basePedidosGlobal = [
    { id: "BOL-98101", fecha: "01/06/2026", timestamp: new Date(2026, 5, 1, 10, 0).getTime(), negocio: "Zeta Kioscos", responsable: "Marcos Zeta", vendedor: "Juan", direccion: "Bv. San Juan 500 (Centro)", contacto: "5493515555555", items: [{ id: "P1", desc: "2x Remera Algodón (Talle M)", sub: 24000, cant: 2, prec: 12000 }], descripcion: "2x Remera Algodón", notas_internas: "", total: 24000, estado_entrega: "entregado", fecha_entregado: "01/06/2026 18:15", estado_pago: "pendiente", motivo_cancelacion: "", comision_aplicada: 3 },
    { id: "BOL-98102", fecha: "03/06/2026", timestamp: new Date(2026, 5, 3, 11, 30).getTime(), negocio: "Anahí Alimentos", responsable: "Anahí Lopez", vendedor: "María", direccion: "Rafael Nuñez 3200 (Cerro)", contacto: "5493513334444", items: [{ id: "P2", desc: "1x Pantalón Denim (Azul)", sub: 28000, cant: 1, prec: 28000 }], descripcion: "1x Pantalón Denim", notas_internas: "", total: 28000, estado_entrega: "entregado", fecha_entregado: "03/06/2026 14:20", estado_pago: "pagado efectivo", motivo_cancelacion: "", comision_aplicada: 5 },
    { id: "BOL-98103", fecha: "08/06/2026", timestamp: new Date(2026, 5, 8, 16, 45).getTime(), negocio: "Supermercado Sol", responsable: "Carlos Menem", vendedor: "Administrador", direccion: "Av. Colón 1200 (Alberdi)", contacto: "5493511112222", items: [{ id: "P3", desc: "2x Buzo Oversize (Gris)", sub: 45000, cant: 2, prec: 22500 }], descripcion: "2x Buzo Oversize", notas_internas: "Dejar en depósito", total: 45000, estado_entrega: "entregado", fecha_entregado: "09/06/2026 09:10", estado_pago: "pendiente", motivo_cancelacion: "", comision_aplicada: 0 },
    { id: "BOL-98104", fecha: "10/06/2026", timestamp: new Date(2026, 5, 10, 14, 0).getTime(), negocio: "Kiosco El Pela", responsable: "Pelado Gomez", vendedor: "Juan", direccion: "Ruta 20 Km 5 (San Roque)", contacto: "5493518889999", items: [{ id: "P4", desc: "10x Gorra Urbana (Negra)", sub: 65000, cant: 10, prec: 6500 }], descripcion: "10x Gorra Urbana", notas_internas: "", total: 65000, estado_entrega: "entregado", fecha_entregado: "11/06/2026 12:00", estado_pago: "pagado transferencia", motivo_cancelacion: "", comision_aplicada: 3 },
    { id: "BOL-10001", fecha: "15/06/2026", timestamp: new Date(2026, 5, 15, 9, 15).getTime(), negocio: "Zeta Kioscos", responsable: "Marcos Zeta", vendedor: "Juan", direccion: "Bv. San Juan 500 (Centro)", contacto: "5493515555555", items: [{ id: "P1", desc: "1x Remera Algodón (Talle S)", sub: 12000, cant: 1, prec: 12000 }], descripcion: "1x Remera Algodón", notas_internas: "Urgente", total: 12000, estado_entrega: "para_armar", fecha_entregado: "", estado_pago: "pendiente", motivo_cancelacion: "", comision_aplicada: 3 },
    { id: "BOL-10002", fecha: "15/06/2026", timestamp: new Date(2026, 5, 15, 10, 30).getTime(), negocio: "Anahí Alimentos", responsable: "Anahí Lopez", vendedor: "María", direccion: "Rafael Nuñez 3200 (Cerro)", contacto: "5493513334444", items: [{ id: "P5", desc: "1x Zapatillas Running (41)", sub: 70000, cant: 1, prec: 70000 }], descripcion: "1x Zapatillas Running", notas_internas: "", total: 70000, estado_entrega: "listo_despacho", fecha_entregado: "", estado_pago: "pendiente", motivo_cancelacion: "", comision_aplicada: 5 },
    { id: "BOL-10003", fecha: "15/06/2026", timestamp: new Date(2026, 5, 15, 11, 15).getTime(), negocio: "Supermercado Sol", responsable: "Carlos Menem", vendedor: "Administrador", direccion: "Av. Colón 1200 (Alberdi)", contacto: "5493511112222", items: [{ id: "P2", desc: "3x Pantalón Denim (Negro)", sub: 84000, cant: 3, prec: 28000 }], descripcion: "3x Pantalón Denim", notas_internas: "", total: 84000, estado_entrega: "en_ruta", fecha_entregado: "", estado_pago: "pendiente", motivo_cancelacion: "", comision_aplicada: 0 },
    { id: "BOL-10004", fecha: "14/06/2026", timestamp: new Date(2026, 5, 14, 16, 0).getTime(), negocio: "Kiosco El Pela", responsable: "Pelado Gomez", vendedor: "Juan", direccion: "Ruta 20 Km 5 (San Roque)", contacto: "5493518889999", items: [{ id: "P1", desc: "1x Remera Algodón (Talle L)", sub: 12000, cant: 1, prec: 12000 }], descripcion: "1x Remera Algodón", notas_internas: "", total: 12000, estado_entrega: "para_armar", fecha_entregado: "", estado_pago: "cancelado", motivo_cancelacion: "Cliente canceló el pedido por teléfono", comision_aplicada: 3 }
];

let baseGastos = [
    { fecha: "15/06/2026", timestamp: new Date(2026, 5, 15).getTime(), desc: "Combustible Kangoo", monto: 12500 },
    { fecha: "10/06/2026", timestamp: new Date(2026, 5, 10).getTime(), desc: "Insumos de embalaje", monto: 8000 }
];

// Variables Dinámicas Globales
let carritoActual = [];
let chartTopProd = null;
let chartVendRend = null;
let chartBalGen = null;
let productoAEliminar = null;
let notificacionesVistasCount = 0;
let ultimaBoletaGenerada = null;

// Contexto Temporal Simulado 
const HOY_MS = new Date(2026, 5, 15).getTime();
const HOY_INICIO_DIA = new Date(2026, 5, 15, 0, 0, 0).getTime();
const HOY_FIN_DIA = new Date(2026, 5, 15, 23, 59, 59).getTime();
const MES_INICIO = new Date(2026, 5, 1, 0, 0, 0).getTime();

// Helpers 
function formatoMoneda(valor) {
    let numFloat = parseFloat(valor.toString().replace(/\./g, '').replace(/,/g, '.'));
    return isNaN(numFloat) ? "0" : numFloat.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function reverseFormatoMoneda(strValor) { 
    return parseFloat(strValor.toString().replace(/\./g, '').replace(/,/g, '.')); 
}

// Convertidor de Strings Seguro
function safeStr(str) {
    if(!str) return "";
    return encodeURIComponent(str).replace(/'/g, "%27");
}

// =========================================================
// 2. SISTEMA DE NAVEGACIÓN Y ARRANQUE DIRECTO (Sin Login)
// =========================================================
function cambiarPantalla(pantallaObjetivoId) {
    const listadoPantallas = ['pantalla-nuevo-pedido', 'pantalla-logistica', 'pantalla-productos', 'pantalla-admin', 'pantalla-clientes', 'pantalla-gastos', 'pantalla-metricas', 'pantalla-trakeo'];
    
    listadoPantallas.forEach(idBloque => { 
        const nodoHTML = document.getElementById(idBloque); 
        if (nodoHTML) { 
            nodoHTML.classList.remove('block'); 
            nodoHTML.classList.add('hidden'); 
        } 
    });
    
    document.getElementById(pantallaObjetivoId).classList.remove('hidden'); 
    document.getElementById(pantallaObjetivoId).classList.add('block');
    
    if (pantallaObjetivoId === 'pantalla-metricas') { 
        setTimeout(renderizarMétricasYGraficos, 100); 
    }
}

// INICIO BASE HTML (App abierta desde cero)
window.onload = function () {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('tracker')) {
        document.getElementById('app-interna').classList.add('hidden'); 
        document.getElementById('vista-tracker-cliente').classList.remove('hidden'); 
        document.getElementById('vista-tracker-cliente').classList.add('flex');
        iniciarTrackerCliente(urlParams.get('tracker')); return;
    }
    
    // Iniciar sistema directo sin Login
    cargarDatosAjustesUI();
    actualizarSelectores(); 
    renderizarProductosParaEdicion();
    filtrarYOrdenarClientes(); 
    actualizarVistasDependientes(); 
    filtrarVentasAdmin();
    motorNotificaciones(); 
    renderizarGastos(); 
    cambiarPantalla('pantalla-nuevo-pedido');

    document.getElementById('ajuste-logo-input').addEventListener('change', function (e) {
        if (e.target.files[0]) {
            const reader = new FileReader(); reader.onload = function (evt) { configNegocio.logoBase64 = evt.target.result; document.getElementById('preview-logo').src = evt.target.result; document.getElementById('preview-logo').classList.remove('hidden'); }; reader.readAsDataURL(e.target.files[0]);
        }
    });
};

// =========================================================
// 3. MOTOR TEMPORAL INTELIGENTE (Seguro)
// =========================================================
function manejarFiltrosExtra(tipoSeccion) {
    let prefijoHTML = ''; let selectorID = '';
    if(tipoSeccion === 'gastos') { selectorID = 'filtro-fecha-gastos'; prefijoHTML = 'gasto'; }
    if(tipoSeccion === 'rendimiento') { selectorID = 'filtro-rendimiento-fecha'; prefijoHTML = 'rendimiento'; }
    if(tipoSeccion === 'rendimientocomp') { selectorID = 'filtro-rendimiento-comparar'; prefijoHTML = 'rendimientocomp'; }
    if(tipoSeccion === 'balance') { selectorID = 'filtro-balance-fecha'; prefijoHTML = 'balance'; }
    if(tipoSeccion === 'balancecomp') { selectorID = 'filtro-balance-comparar'; prefijoHTML = 'balancecomp'; }
    if(tipoSeccion === 'admin') { selectorID = 'admin-filtro-fecha'; prefijoHTML = 'admin'; }

    let selectElement = document.getElementById(selectorID); if (!selectElement) return;
    let valorFiltro = selectElement.value;

    let divUnica = document.getElementById(`${prefijoHTML}-fecha-unica-div`); let divRango = document.getElementById(`${prefijoHTML}-rango-div`);

    if (divUnica) divUnica.classList.toggle('hidden', valorFiltro !== 'dia');
    if (divRango) divRango.classList.toggle('hidden', valorFiltro !== 'rango');

    if (tipoSeccion === 'gastos') { renderizarGastos(); } 
    else if (tipoSeccion === 'admin') { filtrarVentasAdmin(); }
    else { renderizarMétricasYGraficos(); }
}

function evaluadorTemporal(idFiltroDOM, prefijoInputsDOM, tStamp) {
    let domElement = document.getElementById(idFiltroDOM);
    if (!domElement) return true; // Failsafe
    
    let val = domElement.value;
    if (val === 'todo') return true;
    if (val === 'nada' || val === 'ninguno') return false;
    if (val === 'hoy') return tStamp >= HOY_INICIO_DIA && tStamp <= HOY_FIN_DIA;
    if (val === 'semana') return tStamp >= (HOY_MS - 7 * 24 * 60 * 60 * 1000) && tStamp <= HOY_FIN_DIA;
    if (val === 'mes') return tStamp >= MES_INICIO && tStamp <= HOY_FIN_DIA;
    
    if (val === 'dia') {
        let inU = document.getElementById(`${prefijoInputsDOM}-fecha-unica-input`)?.value;
        if (!inU) return true;
        let p = inU.split('-'); let tInicio = new Date(p[0], p[1]-1, p[2], 0, 0, 0).getTime(); let tFin = new Date(p[0], p[1]-1, p[2], 23, 59, 59).getTime();
        return tStamp >= tInicio && tStamp <= tFin;
    }
    if (val === 'rango') {
        let strI = document.getElementById(`${prefijoInputsDOM}-fecha-ini`)?.value; let strF = document.getElementById(`${prefijoInputsDOM}-fecha-fin`)?.value;
        let ini = strI ? new Date(strI.split('-')[0], strI.split('-')[1]-1, strI.split('-')[2], 0, 0, 0).getTime() : 0;
        let fin = strF ? new Date(strF.split('-')[0], strF.split('-')[1]-1, strF.split('-')[2], 23, 59, 59).getTime() : Infinity;
        return tStamp >= ini && tStamp <= fin;
    }
    return true;
}

// =========================================================
// 4. SISTEMA DE AJUSTES & GESTIÓN DE VENDEDORES
// =========================================================
function abrirAjustes() { 
    document.getElementById('modal-ajustes').classList.remove('hidden'); 
    switchTabAjustes('empresa');
    renderizarTablaVendedores();
}
function cerrarModalAjustes() { document.getElementById('modal-ajustes').classList.add('hidden'); }

function switchTabAjustes(tab) {
    if (tab === 'empresa') {
        document.getElementById('tab-content-empresa').classList.remove('hidden');
        document.getElementById('tab-content-usuarios').classList.add('hidden');
        document.getElementById('tab-btn-empresa').classList.replace('text-slate-500', 'text-blue-700');
        document.getElementById('tab-btn-empresa').classList.add('bg-white', 'shadow-sm');
        document.getElementById('tab-btn-usuarios').classList.remove('bg-white', 'shadow-sm');
        document.getElementById('tab-btn-usuarios').classList.replace('text-blue-700', 'text-slate-500');
    } else {
        document.getElementById('tab-content-usuarios').classList.remove('hidden');
        document.getElementById('tab-content-empresa').classList.add('hidden');
        document.getElementById('tab-btn-usuarios').classList.replace('text-slate-500', 'text-blue-700');
        document.getElementById('tab-btn-usuarios').classList.add('bg-white', 'shadow-sm');
        document.getElementById('tab-btn-empresa').classList.remove('bg-white', 'shadow-sm');
        document.getElementById('tab-btn-empresa').classList.replace('text-blue-700', 'text-slate-500');
    }
}

function cargarDatosAjustesUI() {
    let inputNombre = document.getElementById('ajuste-nombre');
    let inputTel = document.getElementById('ajuste-tel');
    let inputDir = document.getElementById('ajuste-dir');
    let navNombre = document.getElementById('navbar-nombre-empresa');

    if (inputNombre) inputNombre.value = configNegocio.nombre || "";
    if (inputTel) inputTel.value = configNegocio.telefono || "";
    if (inputDir) inputDir.value = configNegocio.direccion || "";
    if (navNombre) navNombre.innerText = "🚀 " + configNegocio.nombre;

    if (configNegocio.logoBase64) {
        let logoDOM = document.getElementById('preview-logo');
        if (logoDOM) {
            logoDOM.src = configNegocio.logoBase64;
            logoDOM.classList.remove('hidden');
        }
    }
}

function guardarAjustesEmpresa() {
    configNegocio.nombre = document.getElementById('ajuste-nombre').value.toUpperCase() || "ORDERFLOW PRO";
    configNegocio.telefono = document.getElementById('ajuste-tel').value;
    configNegocio.direccion = document.getElementById('ajuste-dir').value;
    document.getElementById('navbar-nombre-empresa').innerText = "🚀 " + configNegocio.nombre;
    alert("Datos de la Empresa Guardados.");
}

function renderizarTablaVendedores() {
    const tbody = document.getElementById('tabla-usuarios-body');
    tbody.innerHTML = listaVendedores.map(v => `
        <tr class="border-b bg-white hover:bg-slate-50 transition">
            <td class="p-3 font-bold text-slate-800">${v.nombre}</td>
            <td class="p-3 text-center font-bold text-emerald-600">${v.comision}%</td>
            <td class="p-3 text-center">
                <button onclick="cargarVendedorEdicion('${v.id}')" class="text-blue-500 hover:scale-110 transition mx-1" title="Editar">✏️</button>
                <button onclick="eliminarVendedor('${v.id}')" class="text-rose-500 hover:scale-110 transition mx-1" title="Eliminar">✕</button>
            </td>
        </tr>
    `).join('');
}

function limpiarFormularioVendedor() {
    document.getElementById('form-user-id').value = "";
    document.getElementById('form-user-nombre').value = "";
    document.getElementById('form-user-comision').value = "3";
    document.getElementById('titulo-form-usuario').innerText = "Crear Nuevo Vendedor";
}

function cargarVendedorEdicion(id) {
    const v = listaVendedores.find(x => x.id === id);
    if(!v) return;
    document.getElementById('titulo-form-usuario').innerText = "Editando Perfil: " + v.nombre;
    document.getElementById('form-user-id').value = v.id;
    document.getElementById('form-user-nombre').value = v.nombre;
    document.getElementById('form-user-comision').value = v.comision;
}

function guardarVendedorBackend() {
    let id = document.getElementById('form-user-id').value;
    let nom = document.getElementById('form-user-nombre').value.trim();
    let comi = parseFloat(document.getElementById('form-user-comision').value) || 0;
    
    if(!nom) return alert("Completá el nombre del vendedor.");

    if (id) {
        let vIdx = listaVendedores.findIndex(x => x.id === id);
        listaVendedores[vIdx].nombre = nom; 
        listaVendedores[vIdx].comision = comi;
        alert("Vendedor Actualizado.");
    } else {
        let nID = "V" + (Math.floor(Math.random()*9000)+1000);
        listaVendedores.push({ id: nID, nombre: nom, comision: comi });
        alert("Vendedor Creado.");
    }
    limpiarFormularioVendedor(); renderizarTablaVendedores(); actualizarSelectores();
}

function eliminarVendedor(id) {
    if(confirm("¿Seguro que deseas eliminar este vendedor?")) {
        listaVendedores = listaVendedores.filter(v => v.id !== id); 
        renderizarTablaVendedores(); 
        actualizarSelectores();
    }
}

// =========================================================
// 5. VENTAS EN VIVO Y TABLA 
// =========================================================
function actualizarSelectores() {
    const sVendPedidos = document.getElementById('pedido-vendedor'); 
    const sVendMetricas = document.getElementById('filtro-vendedor-metricas'); 
    const listCli = document.getElementById('lista-clientes-datalist');
    
    if(listCli) { listCli.innerHTML = ""; listaClientes.forEach(c => { listCli.innerHTML += `<option value="${c.negocio}">`; }); }

    // Rellenamos listado de vendedores desde la base "listaVendedores"
    let vendsUnicos = listaVendedores.map(v => v.nombre);
    
    if (sVendPedidos) {
        sVendPedidos.innerHTML = vendsUnicos.map(v => `<option value="${v}">${v}</option>`).join('');
    }

    if (sVendMetricas) {
        sVendMetricas.innerHTML = `<option value="todos">Todos los Vendedores</option>` + vendsUnicos.map(v => `<option value="${v}">${v}</option>`).join('');
    }

    inyectarBuscadorFijo(); 
    renderizarTablaPedido(); 
}

function toggleFormNuevoCliente() { document.getElementById('form-rapido-cliente').classList.toggle('hidden'); }

// INGRESO MANUAL DE PRODUCTOS EN EL CARRITO
function inyectarBuscadorFijo() {
    const selectProd = document.getElementById('add-prod');
    if (selectProd) {
        let htmlOptions = `<option value="">➕ Seleccionar Producto...</option>`;
        catalogoProductos.forEach(p => { 
            htmlOptions += `<option value="${p.id}">${p.nombre}</option>`; 
        });
        selectProd.innerHTML = htmlOptions;
    }
}

function actualizarVarVenta() {
    let id = document.getElementById('add-prod').value;
    let prod = catalogoProductos.find(x => x.id === id);
    let varSelect = document.getElementById('add-var');
    if(!prod || prod.variedades.length === 0) { varSelect.innerHTML = `<option value="Única">Única</option>`; }
    else { varSelect.innerHTML = prod.variedades.map(v => `<option value="${v}">${v}</option>`).join(''); }
}

function agregarProductoCarritoLibre() {
    const idProdSel = document.getElementById('add-prod').value;
    if(!idProdSel) return alert("Seleccioná un producto de la lista inferior primero.");
    const productoEncontrado = catalogoProductos.find(x => x.id === idProdSel);
    if (!productoEncontrado) return;

    let varSel = document.getElementById('add-var').value || "Única";
    let cantSel = parseInt(document.getElementById('add-cant').value);
    if (isNaN(cantSel) || cantSel < 1) cantSel = 1;

    carritoActual.push({
        id: productoEncontrado.id, nombre: productoEncontrado.nombre, variedad: varSel,
        cantidad: cantSel, precio: productoEncontrado.precio, costo: productoEncontrado.costo, subtotal: productoEncontrado.precio * cantSel
    });
    
    // Reset inputs
    document.getElementById('add-prod').value = "";
    document.getElementById('add-var').innerHTML = `<option value="Única">Variedad</option>`;
    document.getElementById('add-cant').value = 1;

    renderizarTablaPedido();
}

function modificarItemCarrito(indice, campoModificado, nuevoValor) {
    let item = carritoActual[indice];

    if (campoModificado === 'producto') {
        const nuevoProd = catalogoProductos.find(x => x.id === nuevoValor);
        if(nuevoProd) { item.id = nuevoProd.id; item.nombre = nuevoProd.nombre; item.variedad = nuevoProd.variedades[0] || "Única"; item.precio = nuevoProd.precio; item.costo = nuevoProd.costo; }
    } else if (campoModificado === 'variedad') { item.variedad = nuevoValor; } 
    else if (campoModificado === 'cantidad') {
        let cantInt = parseInt(nuevoValor); if (isNaN(cantInt) || cantInt < 1) cantInt = 1; item.cantidad = cantInt;
    } else if (campoModificado === 'precio') {
        let precioFloat = reverseFormatoMoneda(nuevoValor); if (isNaN(precioFloat)) precioFloat = item.precio; 
        let precioMinimo = item.costo * 1.10;
        if (precioFloat < precioMinimo) { alert(`El precio ingresado es menor al margen mínimo permitido (+10%).\nSe ajustará automáticamente a $${formatoMoneda(precioMinimo)}`); precioFloat = precioMinimo; }
        item.precio = precioFloat;
    }
    item.subtotal = item.cantidad * item.precio;
    if(campoModificado === 'producto') { renderizarTablaPedido(); } 
    else {
        document.getElementById(`subtotal-fila-${indice}`).innerText = "$" + formatoMoneda(item.subtotal);
        let sumTotal = carritoActual.reduce((acc, curr) => acc + curr.subtotal, 0); document.getElementById('pedido-total-pantalla').innerText = formatoMoneda(sumTotal);
    }
}

function renderizarTablaPedido() {
    const tbody = document.getElementById('detalle-pedido-body'); 
    tbody.innerHTML = ""; 
    let sumatoriaTotal = 0;

    if (carritoActual.length === 0) { 
        tbody.innerHTML = `<tr><td colspan="6" class="p-6 text-center text-slate-400 font-bold">El carrito está vacío. Agregá productos usando los controles de abajo.</td></tr>`; 
    } else {
        carritoActual.forEach((item, indice) => {
            sumatoriaTotal += item.subtotal;
            let opcionesProductos = catalogoProductos.map(p => `<option value="${p.id}" ${p.id === item.id ? 'selected' : ''}>${p.nombre}</option>`).join('');
            const productoOriginal = catalogoProductos.find(p => p.id === item.id);
            let opcionesVariedad = productoOriginal ? productoOriginal.variedades.map(v => { let estaSeleccionado = (v === item.variedad) ? 'selected' : ''; return `<option value="${v}" ${estaSeleccionado}>${v}</option>`; }).join('') : `<option>${item.variedad}</option>`;

            tbody.innerHTML += `
            <tr class="border-b bg-slate-50 text-sm hover:bg-slate-100 transition">
                <td class="p-2 align-middle"><select onchange="modificarItemCarrito(${indice}, 'producto', this.value)" class="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 bg-white font-semibold text-slate-700">${opcionesProductos}</select></td>
                <td class="p-2 align-middle"><select onchange="modificarItemCarrito(${indice}, 'variedad', this.value)" class="w-full p-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 bg-white font-semibold text-slate-700">${opcionesVariedad}</select></td>
                <td class="p-2 text-center align-middle"><input type="number" min="1" value="${item.cantidad}" oninput="modificarItemCarrito(${indice}, 'cantidad', this.value)" class="w-20 p-2 border border-slate-300 text-center font-bold outline-none rounded-lg focus:ring-2 focus:ring-blue-400"></td>
                <td class="p-2 text-right flex flex-col items-end justify-center align-middle"><div class="flex items-center"><span class="font-bold text-slate-500 mr-1">$</span><input type="number" value="${item.precio}" onchange="modificarItemCarrito(${indice}, 'precio', this.value)" class="w-24 p-2.5 border border-blue-400 text-right font-bold text-blue-700 outline-none rounded-lg focus:ring-2 focus:ring-blue-400" id="input-precio-${indice}"></div><span class="text-[10px] text-rose-500 font-bold mt-1">Límite: $${formatoMoneda(item.costo * 1.10)}</span></td>
                <td class="p-2 text-right font-black text-slate-800 text-base align-middle" id="subtotal-fila-${indice}">$${formatoMoneda(item.subtotal)}</td>
                <td class="p-2 text-center align-middle"><button onclick="carritoActual.splice(${indice}, 1); renderizarTablaPedido();" class="text-rose-500 font-bold bg-white w-10 h-10 rounded-full shadow hover:bg-rose-50 hover:scale-110 transition border border-rose-100" title="Quitar Ítem">✕</button></td>
            </tr>`;
        });
    }
    document.getElementById('pedido-total-pantalla').innerText = formatoMoneda(sumatoriaTotal);
}

function finalizarYGuardarPedido() {
    if (carritoActual.length === 0) { alert("El pedido está vacío. Agregá al menos un producto."); return; }
    let inputBuscadorCliente = document.getElementById('pedido-cliente-input').value.trim();
    let esClienteNuevoRapido = !document.getElementById('form-rapido-cliente').classList.contains('hidden');
    
    if (!inputBuscadorCliente && !esClienteNuevoRapido) { alert("Especifique un cliente o seleccione uno de la lista."); return; }

    let clienteBase = listaClientes.find(c => c.negocio.toLowerCase() === inputBuscadorCliente.toLowerCase());
    let valNegocio = clienteBase ? clienteBase.negocio : (document.getElementById('nc-negocio').value || inputBuscadorCliente);
    let valResponsable = clienteBase ? clienteBase.responsable : document.getElementById('nc-responsable').value;
    let valDireccion = clienteBase ? clienteBase.direccion : document.getElementById('nc-direccion').value;
    let valBarrio = clienteBase ? clienteBase.barrio : document.getElementById('nc-barrio').value;
    let valContacto = clienteBase ? clienteBase.contacto : document.getElementById('nc-whatsapp').value;
    let valHorarios = clienteBase ? clienteBase.horarios : document.getElementById('nc-horarios').value;
    let valVendedor = document.getElementById('pedido-vendedor').value;

    let vendedorData = listaVendedores.find(u => u.nombre === valVendedor);
    let comisActual = vendedorData ? vendedorData.comision : 0;

    if (!clienteBase) {
        if(!valNegocio) { alert("Obligatorio: Escribir el nombre comercial."); return; }
        let cNac = document.getElementById('nc-cumple').value;
        listaClientes.push({
            negocio: valNegocio, responsable: valResponsable, direccion: valDireccion, barrio: valBarrio, horarios: valHorarios,
            vendedor: valVendedor, cumpleanos: cNac ? cNac.substring(5) : "", fecha_alta: new Date().toLocaleDateString(),
            ultimaFechaStr: new Date().toLocaleDateString(), ultimaFechaTimestamp: Date.now(), contacto: valContacto, dias_credito: 7
        });
        actualizarSelectores(); filtrarYOrdenarClientes();
    } else {
        clienteBase.ultimaFechaStr = new Date().toLocaleDateString(); clienteBase.ultimaFechaTimestamp = Date.now();
    }

    const idBoleta = "BOL-" + Math.floor(100000 + Math.random() * 900000); const objFechaActual = new Date();
    const itemsProcesados = carritoActual.map(i => ({ id: i.id, desc: `${i.nombre} (${i.variedad})`, cant: i.cantidad, prec: i.precio, sub: i.subtotal }));
    const notasAdicionales = document.getElementById('pedido-descripcion').value; const tipoPago = document.getElementById('pedido-pago').value; const totalVentaLimpio = reverseFormatoMoneda(document.getElementById('pedido-total-pantalla').innerText);

    let nuevoPedidoAprobado = {
        id: idBoleta, fecha: objFechaActual.toLocaleDateString(), timestamp: objFechaActual.getTime(), negocio: valNegocio,
        responsable: valResponsable, vendedor: valVendedor, comision_aplicada: comisActual, direccion: `${valDireccion} (${valBarrio})`, contacto: valContacto,
        items: itemsProcesados, descripcion: itemsProcesados.map(i => `${i.cant}x ${i.desc}`).join(" + "), notas_internas: notasAdicionales,
        total: totalVentaLimpio, estado_entrega: "para_armar", fecha_entregado: "", estado_pago: tipoPago, motivo_cancelacion: ""
    };
    
    basePedidosGlobal.push(nuevoPedidoAprobado); ultimaBoletaGenerada = nuevoPedidoAprobado;

    carritoActual = []; renderizarTablaPedido(); document.getElementById('pedido-cliente-input').value = ""; document.getElementById('pedido-descripcion').value = "";
    if(esClienteNuevoRapido) {
        document.getElementById('nc-negocio').value = ""; document.getElementById('nc-responsable').value = ""; document.getElementById('nc-direccion').value = ""; document.getElementById('nc-barrio').value = ""; document.getElementById('nc-whatsapp').value = ""; document.getElementById('nc-horarios').value = ""; document.getElementById('nc-cumple').value = ""; toggleFormNuevoCliente();
    }
    
    actualizarVistasDependientes(); filtrarVentasAdmin(); motorNotificaciones(); try { renderizarMétricasYGraficos(); } catch(e){}
    document.getElementById('modal-enviar-pdf').classList.remove('hidden');
}

function enviarPdfCliente() {
    if (ultimaBoletaGenerada) {
        let numCelularDestino = ultimaBoletaGenerada.contacto ? ultimaBoletaGenerada.contacto.replace(/\D/g, '') : "";
        let urlTracker = window.location.origin + window.location.pathname + "?tracker=" + ultimaBoletaGenerada.id;
        let msjWhatsApp = encodeURIComponent(`Hola ${ultimaBoletaGenerada.responsable}, tu pedido por $${formatoMoneda(ultimaBoletaGenerada.total)} fue recibido en ${configNegocio.nombre}.\n\nPodés descargar tu comprobante de compra y seguir el envío en vivo acá:\n${urlTracker}`);
        
        // Abre inmediato (evita popup blocker)
        window.open(`https://wa.me/${numCelularDestino}?text=${msjWhatsApp}`, '_blank');
        imprimirBoletaCliente(ultimaBoletaGenerada.id); 
    }
    cerrarModalPdf();
}

function cerrarModalPdf() { document.getElementById('modal-enviar-pdf').classList.add('hidden'); ultimaBoletaGenerada = null; }

// =========================================================
// 6. MÓDULO DE LOGÍSTICA (Operaciones y PDF)
// =========================================================
function actualizarVistasDependientes() {
    const listaArmado = basePedidosGlobal.filter(p => p.estado_entrega === "para_armar" && p.estado_pago !== "cancelado");
    const listaRuta = basePedidosGlobal.filter(p => (p.estado_entrega === "listo_despacho" || p.estado_entrega === "en_ruta") && p.estado_pago !== "cancelado");
    
    document.getElementById('contador-armar').innerText = listaArmado.length; document.getElementById('contador-listo').innerText = listaRuta.length;

    const tablaArmarHTML = document.getElementById('tabla-para-armar-body');
    if (listaArmado.length === 0) { tablaArmarHTML.innerHTML = `<tr><td colspan="5" class="p-4 text-center font-bold text-slate-400">Sin tareas en depósito.</td></tr>`; } 
    else {
        tablaArmarHTML.innerHTML = listaArmado.map(p => `
            <tr class="border-b hover:bg-slate-50">
                <td class="p-3 font-bold"><button onclick="abrirDetalleBoleta('${p.id}')" class="text-blue-600 hover:text-blue-800 hover:underline transition">${p.id}</button></td>
                <td class="p-3"><button onclick="abrirFicha('${safeStr(p.negocio)}')" class="hover:text-blue-600 font-bold text-slate-800 transition text-left">${p.negocio}</button></td>
                <td class="p-3 text-xs text-slate-600">${p.descripcion}</td>
                <td class="p-3 text-center"><select onchange="cambiarEstadoLog('${p.id}', this.value)" class="p-2 border border-yellow-300 rounded bg-yellow-50 font-bold text-yellow-800 outline-none"><option value="para_armar" selected>Para Armar</option><option value="listo_despacho">✅ Listo (A Despacho)</option><option value="cancelado">❌ Cancelar Pedido</option></select></td>
                <td class="p-3 text-center"><button onclick="imprimirBoletaDobleA4('${p.id}')" class="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition">🖨️ PDF Doble</button></td>
            </tr>
        `).join('');
    }

    const tablaRutaHTML = document.getElementById('tabla-listo-entrega-body');
    if (listaRuta.length === 0) { tablaRutaHTML.innerHTML = `<tr><td colspan="4" class="p-4 text-center font-bold text-slate-400">Sin vehículos en ruta de entrega.</td></tr>`; } 
    else {
        tablaRutaHTML.innerHTML = listaRuta.map(p => {
            let seleccionListo = p.estado_entrega === 'listo_despacho' ? 'selected' : ''; let seleccionRuta = p.estado_entrega === 'en_ruta' ? 'selected' : '';
            return `
            <tr class="border-b hover:bg-slate-50">
                <td class="p-3 font-bold"><button onclick="abrirDetalleBoleta('${p.id}')" class="text-blue-600 hover:text-blue-800 hover:underline transition">${p.id}</button></td>
                <td class="p-3"><button onclick="abrirFicha('${safeStr(p.negocio)}')" class="hover:text-blue-600 font-bold text-slate-800 transition text-left">${p.negocio}</button><br><span class="text-xs text-slate-500 font-semibold">${p.direccion}</span></td>
                <td class="p-3 text-center"><select onchange="cambiarEstadoLog('${p.id}', this.value)" class="p-2 border border-blue-300 rounded-lg bg-blue-50 font-bold text-blue-800 outline-none w-full"><option value="para_armar">Volver a Armado</option><option value="listo_despacho" ${seleccionListo}>En Depósito (Esperando)</option><option value="en_ruta" ${seleccionRuta}>🚚 En Camino (Repartiendo)</option><option value="entregado">✅ Entregado con Éxito</option></select></td>
                <td class="p-3 text-center"><button onclick="imprimirBoletaDobleA4('${p.id}')" class="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition">🖨️ PDF Doble</button></td>
            </tr>`;
        }).join('');
    }
}

function cambiarEstadoLog(id, nuevoEstado) {
    let pedidoUbicado = basePedidosGlobal.find(x => x.id === id);
    if (nuevoEstado === 'cancelado') {
        let confirmarAccion = prompt("Por favor, ingrese un motivo para cancelar definitivamente este pedido:");
        if (!confirmarAccion) { actualizarVistasDependientes(); return; }
        pedidoUbicado.estado_pago = 'cancelado'; pedidoUbicado.motivo_cancelacion = confirmarAccion; pedidoUbicado.estado_entrega = "para_armar"; // Desvincular
    } else if (nuevoEstado === 'entregado') {
        let confirmarAccion = confirm("¿Marcar Entregado?\nEsta acción sacará el pedido de Logística y le registrará la hora exacta de entrega.");
        if (confirmarAccion) { pedidoUbicado.estado_entrega = nuevoEstado; pedidoUbicado.fecha_entregado = new Date().toLocaleString(); }
    } else { pedidoUbicado.estado_entrega = nuevoEstado; }
    actualizarVistasDependientes(); filtrarVentasAdmin(); try{ renderizarMétricasYGraficos(); } catch(e){}
}

function armarRutaMaps() {
    let arrayRutas = basePedidosGlobal.filter(p => (p.estado_entrega === "listo_despacho" || p.estado_entrega === "en_ruta") && p.estado_pago !== "cancelado");
    let baseOperativa = configNegocio.direccion.trim() !== "" ? configNegocio.direccion : "Córdoba, Argentina";
    let hipervinculoGoogle = "https://www.google.com/maps/dir/" + encodeURIComponent(baseOperativa);
    arrayRutas.forEach(p => { hipervinculoGoogle += `/${encodeURIComponent(p.direccion + ", Córdoba, Argentina")}`; });
    if (arrayRutas.length === 0) { alert("No hay vehículos listos o en ruta para mapear."); return; }
    window.open(hipervinculoGoogle, '_blank');
}

// PDF PARA LOGÍSTICA
function imprimirBoletaDobleA4(idBoleta) {
    const pedidoPDF = basePedidosGlobal.find(p => p.id === idBoleta); const { jsPDF } = window.jspdf; const documento = new jsPDF({ orientation: "landscape", format: "a4", unit: "mm" });
    dibujarMitadBoletaAesthetic(documento, pedidoPDF, 10, "ORIGINAL LOGÍSTICA", true);
    documento.setDrawColor(200, 200, 200); documento.setLineDash([3, 3], 0); documento.line(148.5, 0, 148.5, 210); documento.setLineDash([], 0);
    dibujarMitadBoletaAesthetic(documento, pedidoPDF, 158.5, "DUPLICADO LOGÍSTICA", true);
    documento.autoPrint(); window.open(documento.output('bloburl'), '_blank');
}

// PDF PARA CLIENTE
function imprimirBoletaCliente(idBoleta) {
    const pedidoPDF = basePedidosGlobal.find(p => p.id === idBoleta); const { jsPDF } = window.jspdf; const documento = new jsPDF({ orientation: "portrait", format: "a4", unit: "mm" });
    dibujarMitadBoletaAesthetic(documento, pedidoPDF, 20, "COMPROBANTE ELECTRÓNICO", false);
    documento.save(`Comprobante_${pedidoPDF.id}.pdf`);
}

function dibujarMitadBoletaAesthetic(doc, ped, startX, tipoStr, requiereFirmasAbajo) {
    let anchoColumna = requiereFirmasAbajo ? 128.5 : 170; 
    
    doc.setFillColor(30, 58, 138); doc.rect(startX, 0, anchoColumna, 32, 'F');
    if (configNegocio.logoBase64) { try { doc.addImage(configNegocio.logoBase64, 'JPEG', startX+5, 5, 20, 20); } catch(errorControlado) {} }
    let margenXTextoLogo = configNegocio.logoBase64 ? startX + 30 : startX + 5;
    
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.text(configNegocio.nombre, margenXTextoLogo, 12);
    doc.setFontSize(9); doc.setFont("helvetica", "normal");
    if (configNegocio.telefono) doc.text("Tel: " + configNegocio.telefono, margenXTextoLogo, 18);
    if (configNegocio.direccion) doc.text(configNegocio.direccion, margenXTextoLogo, 23);
    
    doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.text(tipoStr, startX + anchoColumna - 5, 18, { align: "right" });
    
    doc.setTextColor(51, 65, 85); doc.setFontSize(10); doc.setFont("helvetica", "normal");
    doc.text(`Boleta N°: `, startX+5, 42); doc.setFont("helvetica", "bold"); doc.text(`${ped.id}`, startX+25, 42);
    doc.setFont("helvetica", "normal"); doc.text(`Fecha: ${ped.fecha}`, startX+5, 48);
    doc.text(`Cliente: `, startX+55, 42); doc.setFont("helvetica", "bold"); doc.text(`${ped.negocio}`, startX+70, 42);
    doc.setFont("helvetica", "normal"); doc.text(`Dirección: ${ped.direccion}`, startX+55, 48);
    
    doc.setFillColor(241, 245, 249); doc.rect(startX+5, 55, anchoColumna-10, 8, 'F'); doc.setFont("helvetica", "bold");
    doc.text("Cant.", startX+8, 60); doc.text("Descripción del Artículo", startX + 22, 60); doc.text("Subtotal", startX + anchoColumna - 25, 60);
    
    doc.setFont("helvetica", "normal"); let coordenadaYIterativa = 68;
    ped.items.forEach(iteradorItem => {
        doc.text(iteradorItem.cant.toString(), startX+8, coordenadaYIterativa);
        doc.text(iteradorItem.desc, startX + 22, coordenadaYIterativa);
        doc.text("$" + formatoMoneda(iteradorItem.sub), startX + anchoColumna - 25, coordenadaYIterativa);
        coordenadaYIterativa += 8; doc.setDrawColor(226, 232, 240); doc.line(startX+5, coordenadaYIterativa-2, startX + anchoColumna - 5, coordenadaYIterativa-2);
    });
    
    doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.text(`TOTAL: $${formatoMoneda(ped.total)}`, startX + anchoColumna - 45, coordenadaYIterativa + 10);
    
    if (requiereFirmasAbajo) {
        let footerY = 175; doc.setDrawColor(203, 213, 225); doc.rect(startX+5, footerY, anchoColumna-10, 25);
        doc.setFontSize(10); doc.setFont("helvetica", "normal"); doc.text("Firma: ____________________", startX + 10, footerY + 10); doc.text("Aclaración: ________________", startX + 10, footerY + 20); doc.text("DNI: ______________________", startX + 65, footerY + 10);
        doc.text(`Estado Cobro:`, startX + 65, footerY + 20); doc.setFont("helvetica", "bold"); doc.text(`Pagado [   ]   Pendiente [   ]`, startX + 88, footerY + 20);
    } else {
        doc.setFontSize(10); doc.setFont("helvetica", "bold"); doc.setTextColor(37, 99, 235); doc.text(`Estado del Pago: ${ped.estado_pago.toUpperCase()}`, startX+5, coordenadaYIterativa + 30);
        let mapEst = {'para_armar':'En Depósito (Armado)', 'listo_despacho':'Listo para Despacho', 'en_ruta':'En Camino', 'entregado':'Entregado con Éxito'}; doc.text(`Estado del Envío: ${mapEst[ped.estado_entrega].toUpperCase()}`, startX+5, coordenadaYIterativa + 36);
        doc.setFont("helvetica", "normal"); doc.text(`Para seguir en tiempo real el estado logístico de su pedido, visite:`, startX+5, coordenadaYIterativa + 46); doc.setFont("helvetica", "bold"); doc.text(`${window.location.origin}${window.location.pathname}?tracker=${ped.id}`, startX+5, coordenadaYIterativa + 52); doc.setTextColor(0, 0, 0); 
    }
}

// =========================================================
// 7. ADMINISTRACIÓN DEL CATÁLOGO
// =========================================================
function renderizarProductosParaEdicion() {
    const textoFiltro = document.getElementById('buscador-catalogo')?.value.toLowerCase() || "";
    const tbodyCat = document.getElementById('tabla-productos-lista'); tbodyCat.innerHTML = "";
    
    catalogoProductos.filter(p => p.nombre.toLowerCase().includes(textoFiltro)).forEach((p) => {
        let precioMinimoPermitido = p.costo * 1.10;
        tbodyCat.innerHTML += `
        <tr class="border-b hover:bg-slate-50 transition">
            <td class="p-4 font-bold text-slate-800">${p.nombre}</td>
            <td class="p-4 text-right"><input type="number" id="e-c-${p.id}" value="${p.costo}" class="w-24 p-2 border border-slate-300 rounded-lg font-bold text-slate-600 outline-none focus:border-blue-500 text-right"></td>
            <td class="p-4 text-right"><input type="number" id="e-p-${p.id}" value="${p.precio}" class="w-24 p-2 border border-blue-400 rounded-lg font-bold text-blue-700 outline-none focus:ring-2 bg-blue-50/50 text-right"></td>
            <td class="p-4 text-center font-bold text-slate-500">$${formatoMoneda(precioMinimoPermitido)}</td>
            <td class="p-4 text-center"><button onclick="abrirModalEliminarProducto('${p.id}')" class="text-rose-500 font-black bg-white w-8 h-8 rounded-full shadow hover:bg-rose-50 hover:scale-110 transition border border-rose-100">✕</button></td>
        </tr>`;
    });
}
function crearNuevoProducto() {
    let n = document.getElementById('np-nombre').value.trim(); let c = parseFloat(document.getElementById('np-costo').value); let p = parseFloat(document.getElementById('np-precio').value); let v = document.getElementById('np-variedades').value.trim();
    if(!n || isNaN(c) || isNaN(p)) return alert("Completá nombre, costo neto y precio de venta para crear un artículo.");
    let arrV = v ? v.split(',').map(x=>x.trim()).filter(x=>x) : ["Única"]; if(p < c*1.1) p = c*1.1; 
    let newId = "P" + (catalogoProductos.length + 1 + Math.floor(Math.random()*1000));
    catalogoProductos.push({ id: newId, nombre: n, costo: c, precio: p, variedades: arrV });
    document.getElementById('np-nombre').value = ""; document.getElementById('np-costo').value = ""; document.getElementById('np-precio').value = ""; document.getElementById('np-variedades').value = "";
    renderizarProductosParaEdicion(); actualizarSelectores(); alert("Producto agregado exitosamente al sistema.");
}
function guardarTodosLosProductos() {
    catalogoProductos.forEach(p => {
        let nuevoCosto = parseFloat(document.getElementById(`e-c-${p.id}`)?.value) || p.costo; let nuevoPrecio = parseFloat(document.getElementById(`e-p-${p.id}`)?.value) || p.precio;
        if (nuevoPrecio < (nuevoCosto * 1.10)) { nuevoPrecio = nuevoCosto * 1.10; } p.costo = nuevoCosto; p.precio = nuevoPrecio;
    });
    renderizarProductosParaEdicion(); actualizarSelectores(); alert("Catálogo base actualizado y validado correctamente.");
}
function abrirModalEliminarProducto(idProductoBase) { productoAEliminar = idProductoBase; document.getElementById('modal-confirmacion').classList.remove('hidden'); }
function cerrarModalConfirmacion() { document.getElementById('modal-confirmacion').classList.add('hidden'); productoAEliminar = null; }
document.getElementById('btn-confirmar-eliminar').addEventListener('click', () => { catalogoProductos = catalogoProductos.filter(p => p.id !== productoAEliminar); cerrarModalConfirmacion(); renderizarProductosParaEdicion(); actualizarSelectores(); });

// =========================================================
// 8. PANTALLA ADMINISTRACIÓN DE VENTAS Y PAGOS
// =========================================================
function filtrarVentasAdmin() {
    const inputTextoAdmin = document.getElementById('admin-busqueda-cliente').value.toLowerCase();
    const tbodyVentasAdmin = document.getElementById('tabla-admin-ventas'); tbodyVentasAdmin.innerHTML = "";
    
    let datosFinalesFiltrados = basePedidosGlobal.filter(p => {
        let flagCoincideTexto = p.negocio.toLowerCase().includes(inputTextoAdmin) || p.id.toLowerCase().includes(inputTextoAdmin);
        let flagCoincideTiempo = evaluadorTemporal('admin-filtro-fecha', 'admin', p.timestamp);
        return flagCoincideTexto && flagCoincideTiempo;
    });

    datosFinalesFiltrados.slice().reverse().forEach(p => {
        let flagEsCancelada = p.estado_pago === 'cancelado';
        let clienteBase = listaClientes.find(c => c.negocio === p.negocio);
        let limiteDias = (clienteBase && clienteBase.dias_credito !== undefined) ? clienteBase.dias_credito : 7;
        let esDeudaVencida = false;

        if (p.estado_pago === 'pendiente') {
            let diffDias = Math.floor((HOY_MS - p.timestamp) / (1000 * 60 * 60 * 24));
            if (diffDias > limiteDias) esDeudaVencida = true;
        }
        
        let clasesFila = 'border-b transition ';
        if (flagEsCancelada) clasesFila += 'bg-rose-50 hover:bg-rose-100 border-rose-200';
        else if (esDeudaVencida) clasesFila += 'bg-yellow-200 hover:bg-yellow-300 border-yellow-300';
        else clasesFila += 'bg-white hover:bg-slate-50';

        let subEtiquetaCancelado = flagEsCancelada ? `<br><b class="text-xs text-rose-600 font-bold uppercase">Anulación: ${p.motivo_cancelacion}</b>` : '';
        if(esDeudaVencida && !flagEsCancelada) subEtiquetaCancelado = `<br><b class="text-xs text-yellow-800 font-bold uppercase">VENCIDA (+${limiteDias} días)</b>`;
        let clasesSelector = flagEsCancelada ? 'bg-rose-100 text-rose-800' : 'bg-white text-slate-700';

        tbodyVentasAdmin.innerHTML += `
        <tr class="${clasesFila}">
            <td class="p-4"><button onclick="abrirDetalleBoleta('${p.id}')" class="text-blue-600 hover:text-blue-800 hover:underline font-black text-lg transition">${p.id}</button><br><span class="text-xs text-slate-500 font-bold">${p.fecha}</span></td>
            <td class="p-4 font-black text-slate-800"><button onclick="abrirFicha('${safeStr(p.negocio)}')" class="hover:text-blue-600 transition text-left">${p.negocio}</button> ${subEtiquetaCancelado}</td>
            <td class="p-4 text-sm font-semibold text-slate-600">${p.vendedor}</td>
            <td class="p-4"><select onchange="cambiarPagoAdmin('${p.id}', this.value)" class="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-bold shadow-sm outline-none focus:ring-2 focus:ring-blue-300 ${clasesSelector}"><option value="pendiente" ${p.estado_pago === 'pendiente' ? 'selected' : ''}>⏳ Pendiente</option><option value="pagado efectivo" ${p.estado_pago === 'pagado efectivo' ? 'selected' : ''}>💵 Efectivo</option><option value="pagado transferencia" ${p.estado_pago === 'pagado transferencia' ? 'selected' : ''}>🏦 Transf.</option><option value="cancelado" ${flagEsCancelada ? 'selected' : ''}>❌ Cancelado Nulo</option></select></td>
            <td class="p-4 text-right font-black text-lg ${flagEsCancelada ? 'text-rose-400 line-through' : 'text-slate-800'}">$${formatoMoneda(p.total)}</td>
        </tr>`;
    });
}

function cambiarPagoAdmin(idBoletaAfectada, valorDesplegable) {
    let punteroPedido = basePedidosGlobal.find(x => x.id === idBoletaAfectada);
    if (valorDesplegable === 'cancelado') {
        let motivoAuditoria = prompt("ATENCIÓN: Indique obligatoriamente el motivo de la anulación:");
        if (!motivoAuditoria || motivoAuditoria.trim() === "") { alert("Operación denegada. Se requiere un motivo válido."); filtrarVentasAdmin(); return; }
        punteroPedido.motivo_cancelacion = motivoAuditoria; punteroPedido.estado_entrega = "para_armar"; // Desvincula de logística
    } else { punteroPedido.motivo_cancelacion = ""; }
    punteroPedido.estado_pago = valorDesplegable;
    actualizarVistasDependientes(); filtrarVentasAdmin(); motorNotificaciones(); try{ renderizarMétricasYGraficos(); }catch(e){}
}

function abrirDetalleBoleta(id) {
    const pedido = basePedidosGlobal.find(p => p.id === id); if (!pedido) return;
    document.getElementById('md-boleta-id').innerText = pedido.id; 
    document.getElementById('md-cliente').innerHTML = `<button onclick="cerrarModalDetalleBoleta(); abrirFicha('${safeStr(pedido.negocio)}')" class="text-blue-600 hover:text-blue-800 hover:underline transition">${pedido.negocio}</button>`;
    document.getElementById('md-fecha').innerText = pedido.fecha; document.getElementById('md-vendedor').innerText = pedido.vendedor; document.getElementById('md-estado-pago').innerText = pedido.estado_pago === 'cancelado' ? 'Anulado' : pedido.estado_pago;
    
    const dicEstados = { 'para_armar': 'Para Armar', 'listo_despacho': 'Listo', 'en_ruta': 'En Camino', 'entregado': 'Entregado' }; document.getElementById('md-estado-envio').innerText = dicEstados[pedido.estado_entrega] || pedido.estado_entrega;
    
    const tbody = document.getElementById('md-tabla-items');
    tbody.innerHTML = pedido.items.map(item => `<tr class="border-b bg-white hover:bg-slate-50"><td class="p-3 text-center font-bold">${item.cant}</td><td class="p-3 font-semibold text-slate-700">${item.desc}</td><td class="p-3 text-right text-slate-500">$${formatoMoneda(item.prec)}</td><td class="p-3 text-right font-black text-slate-800">$${formatoMoneda(item.sub)}</td></tr>`).join('');
    
    document.getElementById('md-total').innerText = "$" + formatoMoneda(pedido.total); document.getElementById('modal-detalle-boleta').classList.remove('hidden');
}
function cerrarModalDetalleBoleta() { document.getElementById('modal-detalle-boleta').classList.add('hidden'); }

// =========================================================
// 10. DIRECTORIO DE CLIENTES E HISTORIALES
// =========================================================
function abrirModalNuevoClienteDirectorio() { document.getElementById('modal-nuevo-cliente-directorio').classList.remove('hidden'); }
function cerrarModalNuevoClienteDir() { document.getElementById('modal-nuevo-cliente-directorio').classList.add('hidden'); }

function guardarNuevoClienteDir() {
    let n = document.getElementById('ncd-negocio').value.trim(); let r = document.getElementById('ncd-responsable').value.trim();
    let d = document.getElementById('ncd-direccion').value.trim(); let b = document.getElementById('ncd-barrio').value.trim();
    let w = document.getElementById('ncd-whatsapp').value.trim(); let h = document.getElementById('ncd-horarios').value.trim();
    let c = parseInt(document.getElementById('ncd-credito').value); let nac = document.getElementById('ncd-cumple').value;
    
    if(!n) return alert("El Nombre Comercial es obligatorio.");
    listaClientes.push({ negocio: n, responsable: r, direccion: d, barrio: b, horarios: h, vendedor: "Admin", cumpleanos: nac ? nac.substring(5) : "", fecha_alta: new Date().toLocaleDateString(), ultimaFechaStr: new Date().toLocaleDateString(), ultimaFechaTimestamp: Date.now(), contacto: w, dias_credito: isNaN(c) ? 7 : c });
    
    document.getElementById('ncd-negocio').value = ""; document.getElementById('ncd-responsable').value = ""; document.getElementById('ncd-direccion').value = ""; document.getElementById('ncd-barrio').value = ""; document.getElementById('ncd-whatsapp').value = ""; document.getElementById('ncd-horarios').value = ""; document.getElementById('ncd-credito').value = ""; document.getElementById('ncd-cumple').value = "";
    cerrarModalNuevoClienteDir(); actualizarSelectores(); filtrarYOrdenarClientes(); alert("Cliente agregado exitosamente al directorio.");
}

function filtrarYOrdenarClientes() {
    const inputTextoFiltro = document.getElementById('buscador-clientes-directorio')?.value.toLowerCase() || ""; const controlCriterio = document.getElementById('filtro-clientes')?.value || "az";
    let clientesDepurados = listaClientes.filter(c => c.negocio.toLowerCase().includes(inputTextoFiltro) || c.responsable.toLowerCase().includes(inputTextoFiltro));
    
    if (controlCriterio === 'az') { clientesDepurados.sort((a, b) => a.negocio.localeCompare(b.negocio)); } else if (controlCriterio === 'nuevo') { clientesDepurados.sort((a, b) => b.ultimaFechaTimestamp - a.ultimaFechaTimestamp); } else if (controlCriterio === 'viejo') { clientesDepurados.sort((a, b) => a.ultimaFechaTimestamp - b.ultimaFechaTimestamp); }
    
    const inyectorTabla = document.getElementById('tabla-clientes-directorio'); inyectorTabla.innerHTML = "";
    clientesDepurados.forEach(c => {
        let stringSeguroNeg = safeStr(c.negocio);
        inyectorTabla.innerHTML += `<tr class="border-b hover:bg-slate-50 transition"><td class="p-4 font-black text-blue-700 text-lg">${c.negocio}</td><td class="p-4 font-semibold text-slate-700">${c.responsable}</td><td class="p-4 text-sm font-medium text-slate-500">${c.barrio || '-'}</td><td class="p-4 text-sm font-bold text-slate-500">${c.ultimaFechaStr}</td><td class="p-4 text-center flex gap-2 justify-center"><button onclick="abrirFicha('${stringSeguroNeg}')" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow transition">Ficha 📌</button><button onclick="abrirHistorialDirecto('${stringSeguroNeg}')" class="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow transition">Historial 📂</button></td></tr>`;
    });
}

function habilitarEdicionCliente() {
    const inputsEdicion = ['mc-negocio', 'mc-responsable', 'mc-dir', 'mc-barrio', 'mc-horarios', 'mc-vend', 'mc-whatsapp-text', 'mc-cumple'];
    inputsEdicion.forEach(id => { let el = document.getElementById(id); el.readOnly = false; el.classList.remove('bg-transparent', 'border-none'); el.classList.add('border', 'border-blue-400', 'bg-blue-50', 'p-1.5', 'rounded-lg', 'shadow-sm'); });
    let elCredito = document.getElementById('mc-dias-credito'); elCredito.readOnly = false; elCredito.classList.remove('bg-transparent', 'border-none'); elCredito.classList.add('border', 'border-blue-400', 'bg-blue-50', 'shadow-sm');
    document.getElementById('btn-guardar-cliente').classList.remove('hidden'); document.getElementById('btn-whatsapp').classList.add('hidden');
}

function guardarEdicionCliente() {
    const originalName = document.getElementById('mc-negocio-original').value; const cliIndex = listaClientes.findIndex(x => x.negocio === originalName);
    if(cliIndex === -1) return;

    let nuevoNegocio = document.getElementById('mc-negocio').value.trim();
    if(!nuevoNegocio) { alert("El nombre comercial es obligatorio"); return; }
    if (nuevoNegocio !== originalName) { basePedidosGlobal.forEach(p => { if(p.negocio === originalName) p.negocio = nuevoNegocio; }); }

    listaClientes[cliIndex].negocio = nuevoNegocio; listaClientes[cliIndex].responsable = document.getElementById('mc-responsable').value.trim(); listaClientes[cliIndex].direccion = document.getElementById('mc-dir').value.trim(); listaClientes[cliIndex].barrio = document.getElementById('mc-barrio').value.trim(); listaClientes[cliIndex].horarios = document.getElementById('mc-horarios').value.trim(); listaClientes[cliIndex].vendedor = document.getElementById('mc-vend').value.trim(); listaClientes[cliIndex].cumpleanos = document.getElementById('mc-cumple').value.trim(); listaClientes[cliIndex].contacto = document.getElementById('mc-whatsapp-text').value.trim(); listaClientes[cliIndex].dias_credito = parseInt(document.getElementById('mc-dias-credito').value) || 7;

    alert("Ficha de cliente guardada y actualizada en toda la base de datos.");
    filtrarYOrdenarClientes(); filtrarVentasAdmin(); motorNotificaciones(); abrirFicha(safeStr(nuevoNegocio));
}

function abrirFicha(identificadorSeguro) {
    let identificadorNegocio = decodeURIComponent(identificadorSeguro);
    const pCliente = listaClientes.find(x => x.negocio === identificadorNegocio); if(!pCliente) return;

    const inputsEdicion = ['mc-negocio', 'mc-responsable', 'mc-dir', 'mc-barrio', 'mc-horarios', 'mc-vend', 'mc-whatsapp-text', 'mc-cumple'];
    inputsEdicion.forEach(id => { let el = document.getElementById(id); el.readOnly = true; el.classList.remove('border', 'border-blue-400', 'bg-blue-50', 'p-1.5', 'rounded-lg', 'shadow-sm'); el.classList.add('bg-transparent', 'border-none'); });
    let elCredito = document.getElementById('mc-dias-credito'); elCredito.readOnly = true; elCredito.classList.remove('border', 'border-blue-400', 'bg-blue-50', 'shadow-sm'); elCredito.classList.add('bg-transparent', 'border-none');
    document.getElementById('btn-guardar-cliente').classList.add('hidden'); document.getElementById('btn-whatsapp').classList.remove('hidden');

    document.getElementById('mc-negocio-original').value = pCliente.negocio; document.getElementById('mc-negocio').value = pCliente.negocio; document.getElementById('mc-responsable').value = pCliente.responsable; document.getElementById('mc-dir').value = pCliente.direccion; document.getElementById('mc-barrio').value = pCliente.barrio || ''; document.getElementById('mc-vend').value = pCliente.vendedor || ''; document.getElementById('mc-alta').innerText = pCliente.fecha_alta || 'Migrado'; document.getElementById('mc-cumple').value = pCliente.cumpleanos || ''; document.getElementById('mc-horarios').value = pCliente.horarios || ''; document.getElementById('mc-whatsapp-text').value = pCliente.contacto; document.getElementById('btn-whatsapp').href = `https://wa.me/${pCliente.contacto}`; document.getElementById('mc-dias-credito').value = (pCliente.dias_credito !== undefined) ? pCliente.dias_credito : 7;
    document.getElementById('modal-cliente').classList.remove('hidden');
}

function cerrarModal() { document.getElementById('modal-cliente').classList.add('hidden'); }

function abrirHistorialDirecto(identificadorSeguro) {
    let identificadorNegocio = decodeURIComponent(identificadorSeguro);
    document.getElementById('mh-negocio').innerText = identificadorNegocio;
    let comprasHistoricas = basePedidosGlobal.filter(p => p.negocio === identificadorNegocio).slice().reverse();
    const cajaHTML = document.getElementById('tabla-historial-body'); cajaHTML.innerHTML = ""; let sumatoriaSaldoDeudor = 0;
    
    if (comprasHistoricas.length === 0) { cajaHTML.innerHTML = `<tr><td colspan="4" class="text-center p-6 text-slate-400 font-bold">El cliente no registra compras.</td></tr>`; } 
    else {
        comprasHistoricas.forEach(p => {
            let statusLogisticaFormateado = p.estado_entrega.replace('_', ' ').toUpperCase(); if (p.estado_pago === 'cancelado') statusLogisticaFormateado = "NULIFICADO";
            if (p.estado_pago === 'pendiente' && p.estado_entrega === 'entregado' && p.estado_pago !== 'cancelado') { sumatoriaSaldoDeudor += p.total; }
            let colorClase = p.estado_pago === 'pendiente' ? 'text-rose-600' : (p.estado_pago === 'cancelado' ? 'text-slate-300 line-through' : 'text-blue-700');
            let stringPago = p.estado_pago === 'pendiente' ? '⏳ PENDIENTE' : (p.estado_pago === 'cancelado' ? '❌ CANCELADO' : '✅ ABONADO');
            cajaHTML.innerHTML += `<tr class="border-b hover:bg-slate-50 transition"><td class="p-4"><button onclick="abrirDetalleBoleta('${p.id}')" class="text-blue-600 hover:text-blue-800 hover:underline font-black text-sm transition">${p.id}</button><br><span class="text-xs font-bold text-slate-500">${p.fecha}</span></td><td class="p-4 text-xs font-black text-slate-600">${statusLogisticaFormateado}</td><td class="p-4 text-xs font-black text-center text-slate-600 uppercase">${stringPago}</td><td class="p-4 text-right font-black text-lg ${colorClase}">$${formatoMoneda(p.total)}</td></tr>`;
        });
    }
    document.getElementById('mh-saldo').innerText = "$" + formatoMoneda(sumatoriaSaldoDeudor); cerrarModal(); document.getElementById('modal-historial').classList.remove('hidden');
}
function cerrarModalHistorial() { document.getElementById('modal-historial').classList.add('hidden'); }

// =========================================================
// 11. GASTOS Y MÉTRICAS INTELIGENTES (Comisión y Comparativa)
// =========================================================
function agregarGasto() {
    const textoDesc = document.getElementById('gasto-desc').value; const numMonto = parseFloat(document.getElementById('gasto-monto').value);
    if (!textoDesc || isNaN(numMonto)) { alert("Erorr. Completá bien el texto y el número del gasto."); return; }
    baseGastos.push({ fecha: new Date().toLocaleDateString(), timestamp: Date.now(), desc: textoDesc, monto: numMonto });
    document.getElementById('gasto-desc').value = ""; document.getElementById('gasto-monto').value = ""; renderizarGastos(); try{ renderizarBalanceGlobal(); } catch(e){}
}

function renderizarGastos() {
    const trGastosContenedor = document.getElementById('tabla-gastos-body'); trGastosContenedor.innerHTML = ""; let acumuladorGastos = 0;
    if (document.getElementById('filtro-fecha-gastos').value === 'nada') { document.getElementById('total-gastos-pantalla').innerText = "0"; return; }

    baseGastos.forEach(g => {
        if (evaluadorTemporal('filtro-fecha-gastos', 'gasto', g.timestamp)) {
            acumuladorGastos += g.monto; trGastosContenedor.innerHTML += `<tr class="border-b hover:bg-slate-50 transition"><td class="p-4 text-slate-500 text-sm font-bold">${g.fecha}</td><td class="p-4 font-semibold text-slate-800">${g.desc}</td><td class="p-4 text-right font-black text-rose-600 text-lg">$${formatoMoneda(g.monto)}</td></tr>`;
        }
    });
    document.getElementById('total-gastos-pantalla').innerText = formatoMoneda(acumuladorGastos);
}

function renderizarRendimientoComercial() {
    let vSelect = document.getElementById('filtro-vendedor-metricas').value;
    let valFiltroMain = document.getElementById('filtro-rendimiento-fecha').value;
    let valFiltroComp = document.getElementById('filtro-rendimiento-comparar').value;

    let kV = 0; let kCSet = new Set(); let kCob = 0; let kPend = 0; let dVen = []; let dCob = []; let dPen = [];
    let ant_kV = 0; let ant_kCob = 0;

    let mostrarDatos = valFiltroMain !== 'nada';
    let hacerComparacion = valFiltroComp !== 'ninguno' && mostrarDatos;
    
    let prodCount = {}; let vendedorRendMap = {}; let comisionesTotalesAplicadas = 0;

    if (mostrarDatos) {
        basePedidosGlobal.forEach(p => {
            if (p.estado_pago !== 'cancelado' && (vSelect === 'todos' || p.vendedor === vSelect)) {
                if (evaluadorTemporal('filtro-rendimiento-fecha', 'rendimiento', p.timestamp)) {
                    kV++; dVen.push(`[${p.fecha}] ${p.id} - ${p.negocio} | $${formatoMoneda(p.total)}`); kCSet.add(p.negocio);
                    
                    let comisionActualPedido = p.comision_aplicada !== undefined ? p.comision_aplicada : configNegocio.comision;

                    if (p.estado_pago.includes('pagado')) { 
                        kCob += p.total; dCob.push(`[${p.fecha}] ${p.id} - ${p.negocio} | $${formatoMoneda(p.total)}`); 
                        comisionesTotalesAplicadas += p.total * (comisionActualPedido / 100);
                    }
                    else if (p.estado_pago === 'pendiente') { kPend += p.total; dPen.push(`[${p.fecha}] ${p.id} - ${p.negocio} | $${formatoMoneda(p.total)}`); }
                    
                    vendedorRendMap[p.vendedor] = (vendedorRendMap[p.vendedor] || 0) + p.total;
                    p.items.forEach(item => { let shortName = item.desc.split(' (')[0]; prodCount[shortName] = (prodCount[shortName] || 0) + item.cant; });
                }
                
                if (hacerComparacion && evaluadorTemporal('filtro-rendimiento-comparar', 'rendimientocomp', p.timestamp)) {
                    ant_kV++; if (p.estado_pago.includes('pagado')) { ant_kCob += p.total; }
                }
            }
        });

        const tCompCtn = document.getElementById('contenedor-tabla-comparacion');
        if (hacerComparacion) {
            let difV = kV - ant_kV; let pctV = ant_kV === 0 ? 100 : (difV / ant_kV) * 100;
            let difC = kCob - ant_kCob; let pctC = ant_kCob === 0 ? 100 : (difC / ant_kCob) * 100;
            const fD = (val, isMon) => { let s = val > 0 ? '+' : ''; return s + (isMon ? '$'+formatoMoneda(val) : val); };
            const fP = (pct) => { let cl = pct >= 0 ? 'text-emerald-500' : 'text-rose-500'; return `<span class="font-black ${cl}">${pct > 0 ? '+' : ''}${pct.toFixed(1)}%</span>`; };

            document.getElementById('tabla-comparacion-body').innerHTML = `<tr class="border-b bg-white hover:bg-slate-50"><td class="p-4 font-bold text-slate-700">Cant. Ventas Creadas</td><td class="p-4 text-right font-black text-blue-700">${kV}</td><td class="p-4 text-right font-semibold text-slate-500">${ant_kV}</td><td class="p-4 text-right">${fD(difV, false)} (${fP(pctV)})</td></tr><tr class="border-b bg-white hover:bg-slate-50"><td class="p-4 font-bold text-slate-700">Dinero Cobrado a Favor</td><td class="p-4 text-right font-black text-emerald-700">$${formatoMoneda(kCob)}</td><td class="p-4 text-right font-semibold text-slate-500">$${formatoMoneda(ant_kCob)}</td><td class="p-4 text-right">${fD(difC, true)} (${fP(pctC)})</td></tr>`;
            tCompCtn.classList.remove('hidden');
        } else { tCompCtn.classList.add('hidden'); }
    } else { document.getElementById('contenedor-tabla-comparacion').classList.add('hidden'); }

    document.getElementById('metrica-cant-ventas').innerText = kV; document.getElementById('metrica-cant-clientes').innerText = kCSet.size;
    document.getElementById('metrica-cobrado').innerText = "$" + formatoMoneda(kCob); document.getElementById('metrica-por-cobrar').innerText = "$" + formatoMoneda(kPend);
    
    document.getElementById('tt-ventas').innerText = dVen.length > 0 ? "Registro de Boletas:\n" + dVen.join("\n") : "Sin movimientos registrados en este periodo.";
    document.getElementById('tt-clientes').innerText = kCSet.size > 0 ? "Empresas/Negocios Atendidos:\n" + Array.from(kCSet).join("\n") : "Sin clientes en este periodo.";
    document.getElementById('tt-cobrado').innerText = dCob.length > 0 ? "Entradas de Capital (Pagadas):\n" + dCob.join("\n") : "Sin cobros registrados.";
    document.getElementById('tt-pendiente').innerText = dPen.length > 0 ? "Facturas Emitidas Pendientes de Pago:\n" + dPen.join("\n") : "Sin saldos deudores.";

    let ticketProm = kV > 0 ? (kCob + kPend) / kV : 0; document.getElementById('metrica-ticket').innerText = "$" + formatoMoneda(ticketProm);
    
    if(usuarioActual && usuarioActual.role === 'admin') { document.getElementById('label-comision-porcentaje').parentElement.innerText = "Comisión Generada (Total)"; } 
    else { document.getElementById('label-comision-porcentaje').parentElement.innerHTML = `Comisión (<span id="label-comision-porcentaje">${usuarioActual ? usuarioActual.comision : configNegocio.comision}</span>%)`; }
    document.getElementById('metrica-comision').innerText = "$" + formatoMoneda(comisionesTotalesAplicadas);

    let top3Prods = Object.keys(prodCount).sort((a,b) => prodCount[b] - prodCount[a]).slice(0, 3); let dataTopProds = top3Prods.map(k => prodCount[k]);
    
    const cvTop = document.getElementById('graficoTopProductos'); const cvVend = document.getElementById('graficoVendedoresRendimiento');
    if(!cvTop || !cvVend) return;
    if (chartTopProd) chartTopProd.destroy(); if (chartVendRend) chartVendRend.destroy();

    chartTopProd = new Chart(cvTop.getContext('2d'), { type: 'bar', data: { labels: top3Prods.length > 0 ? top3Prods : ['Sin Datos'], datasets: [{ label: 'Unidades Vendidas', data: top3Prods.length > 0 ? dataTopProds : [0], backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981'], borderRadius: 4 }] }, options: { plugins: { title: { display: true, text: 'Top 3 Artículos Más Vendidos (Unidades)' } } } });
    let vendLabels = Object.keys(vendedorRendMap).length > 0 ? Object.keys(vendedorRendMap) : ['Sin Ventas']; let vendData = Object.keys(vendedorRendMap).length > 0 ? Object.values(vendedorRendMap) : [1]; let vendColors = Object.keys(vendedorRendMap).length > 0 ? ['#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'] : ['#E5E7EB'];
    chartVendRend = new Chart(cvVend.getContext('2d'), { type: 'doughnut', data: { labels: vendLabels, datasets: [{ data: vendData, backgroundColor: vendColors, borderWidth: 2 }] }, options: { plugins: { title: { display: true, text: 'Rendimiento por Vendedor ($)' } } } });
}

function renderizarBalanceGlobal() {
    let ingAcum = 0; let egrAcum = 0; let mapaVendedores = {};
    let mostrarAlgo = document.getElementById('filtro-balance-fecha').value !== 'nada';
    let valFiltroComp = document.getElementById('filtro-balance-comparar').value;
    let hacerComparacion = valFiltroComp !== 'ninguno' && mostrarAlgo;

    let ant_ingAcum = 0; let ant_egrAcum = 0;

    if (mostrarAlgo) {
        basePedidosGlobal.forEach(p => {
            if (p.estado_pago !== 'cancelado') {
                if (evaluadorTemporal('filtro-balance-fecha', 'balance', p.timestamp)) { ingAcum += p.total; mapaVendedores[p.vendedor] = (mapaVendedores[p.vendedor] || 0) + p.total; }
                if (hacerComparacion && evaluadorTemporal('filtro-balance-comparar', 'balancecomp', p.timestamp)) { ant_ingAcum += p.total; }
            }
        });

        baseGastos.forEach(g => { 
            if (evaluadorTemporal('filtro-balance-fecha', 'balance', g.timestamp)) { egrAcum += g.monto; } 
            if (hacerComparacion && evaluadorTemporal('filtro-balance-comparar', 'balancecomp', g.timestamp)) { ant_egrAcum += g.monto; }
        });

        const tCompCtnBal = document.getElementById('contenedor-tabla-comparacion-balance');
        if (hacerComparacion) {
            let ant_Neto = ant_ingAcum - ant_egrAcum; let NetoAc = ingAcum - egrAcum;
            let difI = ingAcum - ant_ingAcum; let pctI = ant_ingAcum === 0 ? 100 : (difI / ant_ingAcum) * 100;
            let difE = egrAcum - ant_egrAcum; let pctE = ant_egrAcum === 0 ? 100 : (difE / ant_egrAcum) * 100;
            let difN = NetoAc - ant_Neto; let pctN = ant_Neto === 0 ? 100 : (difN / Math.abs(ant_Neto)) * 100;

            const formatDif = (val) => { let s = val > 0 ? '+' : ''; return s + '$' + formatoMoneda(val); };
            const formatPct = (pct, esGasto) => { 
                let cl = esGasto ? (pct <= 0 ? 'text-emerald-500' : 'text-rose-500') : (pct >= 0 ? 'text-emerald-500' : 'text-rose-500'); return `<span class="font-black ${cl}">${pct > 0 ? '+' : ''}${pct.toFixed(1)}%</span>`; 
            };

            document.getElementById('tabla-comparacion-balance-body').innerHTML = `
                <tr class="border-b bg-white hover:bg-slate-50"><td class="p-4 font-bold text-slate-700">Ingresos Brutos Globales</td><td class="p-4 text-right font-black text-emerald-600">$${formatoMoneda(ingAcum)}</td><td class="p-4 text-right font-semibold text-slate-500">$${formatoMoneda(ant_ingAcum)}</td><td class="p-4 text-right">${formatDif(difI)} (${formatPct(pctI, false)})</td></tr>
                <tr class="border-b bg-white hover:bg-slate-50"><td class="p-4 font-bold text-slate-700">Gastos Operativos Globales</td><td class="p-4 text-right font-black text-rose-600">$${formatoMoneda(egrAcum)}</td><td class="p-4 text-right font-semibold text-slate-500">$${formatoMoneda(ant_egrAcum)}</td><td class="p-4 text-right">${formatDif(difE)} (${formatPct(pctE, true)})</td></tr>
                <tr class="border-b bg-white hover:bg-slate-50"><td class="p-4 font-bold text-slate-700">Balance Neto Empresa</td><td class="p-4 text-right font-black text-blue-700">$${formatoMoneda(NetoAc)}</td><td class="p-4 text-right font-semibold text-slate-500">$${formatoMoneda(ant_Neto)}</td><td class="p-4 text-right">${formatDif(difN)} (${formatPct(pctN, false)})</td></tr>
            `;
            tCompCtnBal.classList.remove('hidden');
        } else { tCompCtnBal.classList.add('hidden'); }
    } else { document.getElementById('contenedor-tabla-comparacion-balance').classList.add('hidden'); }

    let calculoBalanceNeto = ingAcum - egrAcum;
    document.getElementById('metrica-ingresos').innerText = "$" + formatoMoneda(ingAcum); document.getElementById('metrica-egresos').innerText = "$" + formatoMoneda(egrAcum); document.getElementById('metrica-neto').innerText = "$" + formatoMoneda(calculoBalanceNeto);
    
    const cxB = document.getElementById('graficoVentasBalance');
    if(!cxB) return;
    if (chartBalGen) chartBalGen.destroy();

    chartBalGen = new Chart(cxB.getContext('2d'), { type: 'bar', data: { labels: ['Ingresos Brutos', 'Gastos Oper.', 'Balance Neto Libre'], datasets: [{ label: 'Capital ($)', data: [ingAcum, egrAcum, calculoBalanceNeto], backgroundColor: ['#10B981', '#EF4444', '#3B82F6'], borderRadius: 4 }] } });
}

function renderizarMétricasYGraficos() { renderizarRendimientoComercial(); renderizarBalanceGlobal(); }

// =========================================================
// 12. SISTEMA NOTIFICACIONES (Campana Inteligente)
// =========================================================
function toggleNotificaciones() {
    const ventanaNotif = document.getElementById('panel-notificaciones'); ventanaNotif.classList.toggle('show');
    if (ventanaNotif.classList.contains('show')) {
        notificacionesVistasCount = parseInt(document.getElementById('badge-notif-global').getAttribute('data-total') || 0); document.getElementById('badge-notif-global').classList.add('hidden');
    }
}

function motorNotificaciones() {
    let listadoAlertas = [];
    listaClientes.forEach(c => {
        if (c.cumpleanos) {
            let cmpHoy = new Date(HOY_MS); let mesHoy = ('0' + (cmpHoy.getMonth() + 1)).slice(-2); let diaHoy = ('0' + cmpHoy.getDate()).slice(-2); let formatoMD = mesHoy + "-" + diaHoy;
            if(c.cumpleanos === formatoMD) {
                let encodedSnd = encodeURIComponent(`¡Hola ${c.responsable}! ¡Feliz cumpleaños te desea todo el equipo de ${configNegocio.nombre}!`);
                listadoAlertas.push(`<div class="p-4 border-b border-slate-100 text-sm hover:bg-blue-50 cursor-pointer transition flex gap-3 items-center" onclick="window.open('https://wa.me/${c.contacto}?text=${encodedSnd}', '_blank')"><span class="text-3xl drop-shadow-sm">🎂</span><div><p class="font-black text-slate-800 tracking-wide uppercase">Cumple de ${c.negocio}</p><p class="text-xs text-blue-600 font-bold mt-1">Enviar WhatsApp a ${c.responsable}</p></div></div>`);
            }
        }
    });

    basePedidosGlobal.forEach(p => {
        if (p.estado_pago === 'pendiente') {
            let cObj = listaClientes.find(c => c.negocio === p.negocio); let limiteCredito = (cObj && cObj.dias_credito !== undefined) ? cObj.dias_credito : 7;
            let diferenciaDiasExacta = Math.floor((HOY_MS - p.timestamp) / (1000 * 60 * 60 * 24));
            if (diferenciaDiasExacta > limiteCredito) {
                listadoAlertas.push(`<div class="p-4 border-b border-slate-100 text-sm hover:bg-rose-50 cursor-pointer transition flex items-center gap-3" onclick="cambiarPantalla('pantalla-admin'); toggleNotificaciones();"><span class="text-3xl">⚠️</span><div><p class="font-black text-rose-700 tracking-wide uppercase">Deuda Vencida (+${limiteCredito}d)</p><p class="text-xs font-bold text-slate-600 mt-1">${p.negocio} debe boleta ${p.id} hace ${diferenciaDiasExacta} días.</p></div></div>`);
            }
        }
    });

    const numPedidosParaArmar = basePedidosGlobal.filter(p => p.estado_entrega === 'para_armar').length;
    if (numPedidosParaArmar > 0) { listadoAlertas.push(`<div class="p-4 border-b border-slate-100 text-sm hover:bg-yellow-50 cursor-pointer transition flex items-center gap-3" onclick="cambiarPantalla('pantalla-logistica'); toggleNotificaciones();"><span class="text-3xl">📦</span><div><p class="font-black text-yellow-700 tracking-wide uppercase">Tráfico en Depósito</p><p class="text-xs font-bold text-slate-600 mt-1">Tienen ${numPedidosParaArmar} pedidos en cola de armado.</p></div></div>`); }

    const targetHtml = document.getElementById('lista-notificaciones'); const conteoFinal = listadoAlertas.length;
    if (conteoFinal === 0) { targetHtml.innerHTML = `<div class="p-6 text-center text-sm font-bold text-slate-400">Todo excelente. Sistema al día.</div>`; } else { targetHtml.innerHTML = listadoAlertas.join(''); }
    
    const globoD = document.getElementById('badge-notif-global'); globoD.setAttribute('data-total', conteoFinal); let deltaNoLeidas = conteoFinal - notificacionesVistasCount;
    if (deltaNoLeidas > 0) { globoD.innerText = deltaNoLeidas; globoD.classList.remove('hidden'); } else { globoD.classList.add('hidden'); }
}