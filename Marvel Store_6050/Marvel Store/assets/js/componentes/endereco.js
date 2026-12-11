/* =====================================================================
   FORMULÁRIO DE ENDEREÇO — usado no checkout e em "Minha conta"
   Ao digitar o CEP, tenta preencher rua/bairro/cidade pelo ViaCEP
   (serviço público gratuito). Sem internet, a pessoa preenche à mão.
   ===================================================================== */

window.Loja = window.Loja || {};

Loja.endereco = (function () {
    const { esc, erroCampo, somenteDigitos } = Loja.util;

    const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

    function campos(e) {
        e = e || {};
        return `
            <label class="campo c-2"><span>CEP</span>
                <input name="cep" data-mascara="cep" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" value="${esc(e.cep)}" required>
            </label>
            <p class="c-4 cep-status texto-apoio" aria-live="polite"></p>
            <label class="campo c-4"><span>Rua / Avenida</span>
                <input name="rua" autocomplete="address-line1" value="${esc(e.rua)}" required>
            </label>
            <label class="campo c-2"><span>Número</span>
                <input name="numero" inputmode="numeric" value="${esc(e.numero)}" required>
            </label>
            <label class="campo c-3"><span>Complemento <small class="texto-apoio">(opcional)</small></span>
                <input name="complemento" autocomplete="address-line2" value="${esc(e.complemento)}">
            </label>
            <label class="campo c-3"><span>Bairro</span>
                <input name="bairro" value="${esc(e.bairro)}" required>
            </label>
            <label class="campo c-4"><span>Cidade</span>
                <input name="cidade" autocomplete="address-level2" value="${esc(e.cidade)}" required>
            </label>
            <label class="campo c-2"><span>UF</span>
                <select name="uf" autocomplete="address-level1" required>
                    <option value="">--</option>
                    ${UFS.map((uf) => `<option ${e.uf === uf ? "selected" : ""}>${uf}</option>`).join("")}
                </select>
            </label>`;
    }

    /* busca o CEP no ViaCEP e preenche o formulário */
    function ligarCep(form) {
        const status = form.querySelector(".cep-status");
        let ultimo = "";
        form.cep.addEventListener("input", async () => {
            const cep = somenteDigitos(form.cep.value);
            if (cep.length !== 8 || cep === ultimo) return;
            ultimo = cep;
            status.textContent = "Buscando endereço...";
            try {
                const controle = new AbortController();
                const tempo = setTimeout(() => controle.abort(), 4000);
                const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal: controle.signal });
                clearTimeout(tempo);
                const dados = await resposta.json();
                if (dados.erro) { status.textContent = "CEP não encontrado. Preencha o endereço."; return; }
                form.rua.value = dados.logradouro || form.rua.value;
                form.bairro.value = dados.bairro || form.bairro.value;
                form.cidade.value = dados.localidade || form.cidade.value;
                form.uf.value = dados.uf || form.uf.value;
                status.textContent = "Endereço encontrado ✓";
                (form.rua.value ? form.numero : form.rua).focus();
            } catch (e) {
                status.textContent = "Não deu para buscar o CEP agora. Preencha o endereço.";
            }
        });
    }

    /* valida e devolve o objeto do endereço (ou null se tiver erro) */
    function ler(form) {
        const valores = {
            cep: form.cep.value.trim(),
            rua: form.rua.value.trim(),
            numero: form.numero.value.trim(),
            complemento: form.complemento.value.trim(),
            bairro: form.bairro.value.trim(),
            cidade: form.cidade.value.trim(),
            uf: form.uf.value
        };
        const erros = {
            cep: somenteDigitos(valores.cep).length !== 8 ? "CEP com 8 números." : "",
            rua: !valores.rua ? "Informe a rua." : "",
            numero: !valores.numero ? "Informe o número." : "",
            bairro: !valores.bairro ? "Informe o bairro." : "",
            cidade: !valores.cidade ? "Informe a cidade." : "",
            uf: !valores.uf ? "Escolha." : ""
        };
        let primeiro = null;
        Object.entries(erros).forEach(([nome, msg]) => {
            erroCampo(form[nome], msg);
            if (msg && !primeiro) primeiro = form[nome];
        });
        if (primeiro) { primeiro.focus(); return null; }
        return valores;
    }

    function texto(e) {
        if (!e) return "";
        return `${e.rua}, ${e.numero}${e.complemento ? " – " + e.complemento : ""} · ${e.bairro} · ${e.cidade}/${e.uf} · CEP ${e.cep}`;
    }

    return { campos, ligarCep, ler, texto };
})();
