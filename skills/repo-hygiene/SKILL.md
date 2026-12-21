---
name: repo-hygiene
description: Auditar, recuperar e consolidar repositórios Git com segurança, preservando trabalho próprio e a versão canônica.
---

# Auditoria e consolidação segura de repositórios

## Regra fundamental
Preservar todo trabalho próprio. Nunca apagar repositórios, branches, arquivos ou histórico automaticamente. Não criar cópias, branches ou repositórios paralelos sem autorização. Manter a produção em main.

## Inventário e recuperação
1. Consultar metadados, visibilidade, fork, branch padrão e tamanho; paginar todas as branches e registrar os respectivos SHAs.
2. Inspecionar árvores, commits e autoria. Um snapshot com alterações próprias não é descartável. Um repositório só é comprovadamente vazio após verificar a ausência de arquivos e commits.
3. Comparar cada branch com main; quando não houver ancestral comum, comparar árvores e conteúdo por caminho e hash em vez de forçar um merge.
4. Identificar o destino canônico por finalidade, dependências, licença e funcionalidades. Não misturar produtos distintos.
5. Antes de transferir código privado para um destino público, excluir credenciais, dados pessoais, material não autorizado e dependências privadas. Preservar licenças e avisos aplicáveis.
6. Incorporar apenas melhorias úteis, preservando as funcionalidades existentes. Validar o diff, build, typecheck, lint, testes, segurança e acessibilidade conforme o projeto.
7. Atualizar main sem force push e somente após as verificações aplicáveis. Confirmar o SHA remoto, os resultados da CI e a URL publicada quando houver implantação.
8. Registrar itens recuperados, duplicados, bloqueados e evidências. Nunca declarar testes ou implantação concluídos sem confirmação.

## Limites
- Ausência de acesso, árvore incompleta, falhas de teste ou licença incerta: manter o item pendente.
- Arquivamento ou remoção exige verificação de recuperação e autorização específica.
- Não expor conteúdo privado em relatórios públicos.

## Licença deste módulo
A licença MIT abaixo aplica-se especificamente a este módulo e não altera as licenças de outros arquivos do repositório.

MIT License

Copyright (c) 2026 Pedro Belentani (belentani7)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
