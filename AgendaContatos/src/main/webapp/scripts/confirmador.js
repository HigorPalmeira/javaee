/**
 * Confirmação de exclusão de um contato.
 * 
 * @author Higor Palmeira
 * 
 * @param idcon
 */

function confirmar(idcon) {
	let resposta = confirm("Confirma a exclusão deste contato?");
	
	if (resposta === true) {
		window.location.href = "delete?idcon=" + idcon; // sai do documento atual e redireciona para outro local
	}
}