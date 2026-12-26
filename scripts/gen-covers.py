"""Gera capas (card) e diagramas (galeria) SVG dos projetos de RPA.

Uso: python scripts/gen-covers.py   (escreve em public/)
Clientes ficam anônimos de propósito: nada de marca, IP, VM ou pessoa.
"""
from pathlib import Path
from xml.sax.saxutils import escape

OUT = Path(__file__).resolve().parent.parent / "public"
FG, MUTED, CARD = "#e8e9f5", "#9a9cb0", "#16161f"
BLUE, VIOLET, TEAL, AMBER, PINK, GREEN = "#7c93ff", "#c4a7e7", "#38e1d6", "#f6c177", "#eb6f92", "#9ccfd8"


def diagram(comment, title, stages, footer, accent, arrows=True):
    """Diagrama da galeria. stages: [(rótulo, [(título, [linhas], cor)])]; arrows=False p/ colunas que são só agrupamento."""
    W, top, gap = 1200, 128, 36
    H = max(sum(34 + 19 * len(l) + 14 for _, l, _ in boxes) for _, boxes in stages) + top - 14 + 96
    p = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Inter, system-ui, sans-serif">',
        '<defs><radialGradient id="bg" cx="50%" cy="35%" r="85%"><stop offset="0%" stop-color="#13131c"/><stop offset="100%" stop-color="#0b0b12"/></radialGradient>',
        f'<marker id="ah" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L7,3 L0,6 Z" fill="{MUTED}"/></marker></defs>',
        f'<rect width="{W}" height="{H}" fill="url(#bg)"/>',
        f'<text x="40" y="46" font-size="13" fill="{accent}" font-family="monospace">{escape(comment)}</text>',
        f'<text x="40" y="76" font-size="22" font-weight="800" fill="{FG}">{escape(title)}</text>',
    ]
    n = len(stages)
    colw = (W - 80 - gap * (n - 1)) / n
    for i, (label, boxes) in enumerate(stages):
        x, y = 40 + i * (colw + gap), top
        p.append(f'<text x="{x:.0f}" y="{top - 12}" font-size="11" fill="{MUTED}" font-family="monospace" letter-spacing="1">{escape(label.upper())}</text>')
        for bt, lines, color in boxes:
            bh = 34 + 19 * len(lines)
            p.append(f'<rect x="{x:.0f}" y="{y}" width="{colw:.0f}" height="{bh}" rx="12" fill="{CARD}" stroke="{color}" stroke-opacity="0.55" stroke-width="1.5"/>')
            p.append(f'<rect x="{x:.0f}" y="{y}" width="4" height="{bh}" rx="2" fill="{color}"/>')
            p.append(f'<text x="{x + 18:.0f}" y="{y + 23}" font-size="14.5" font-weight="700" fill="{FG}">{escape(bt)}</text>')
            for j, ln in enumerate(lines):
                p.append(f'<text x="{x + 18:.0f}" y="{y + 44 + 19 * j}" font-size="12" fill="{MUTED}">{escape(ln)}</text>')
            y += bh + 14
        if arrows and i < n - 1:
            ax = x + colw + 4
            p.append(f'<line x1="{ax:.0f}" y1="{top + 20}" x2="{ax + gap - 10:.0f}" y2="{top + 20}" stroke="{MUTED}" stroke-width="1.8" marker-end="url(#ah)"/>')
    p.append(f'<line x1="40" y1="{H - 62}" x2="{W - 40}" y2="{H - 62}" stroke="{MUTED}" stroke-opacity="0.25"/>')
    p.append(f'<text x="40" y="{H - 34}" font-size="13" fill="{MUTED}" font-family="monospace">{escape(footer)}</text>')
    p.append("</svg>")
    return "\n".join(p)


def card(comment, name, flow, accent):
    """Capa do card (~2.2:1, mesma proporção da capa no grid): título grande + fluxo em chips."""
    cw, ch = 560, 255
    p = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {cw} {ch}" width="{cw}" height="{ch}" font-family="Inter, system-ui, sans-serif">',
        '<defs><radialGradient id="bg" cx="30%" cy="20%" r="95%"><stop offset="0%" stop-color="#171723"/><stop offset="100%" stop-color="#0b0b12"/></radialGradient></defs>',
        f'<rect width="{cw}" height="{ch}" fill="url(#bg)"/>',
        f'<circle cx="{cw - 90}" cy="40" r="120" fill="{accent}" fill-opacity="0.07"/>',
        f'<text x="32" y="68" font-size="15" fill="{accent}" font-family="monospace">{escape(comment)}</text>',
        f'<text x="32" y="112" font-size="38" font-weight="800" fill="{FG}">{escape(name)}</text>',
    ]
    x, y = 32, 150
    for i, step in enumerate(flow):
        w = 20 + 9.2 * len(step)
        if x + w > cw - 32:
            x, y = 32, y + 46
        p.append(f'<rect x="{x:.0f}" y="{y}" width="{w:.0f}" height="34" rx="9" fill="{CARD}" stroke="{accent}" stroke-opacity="0.6" stroke-width="1.5"/>')
        p.append(f'<text x="{x + 10:.0f}" y="{y + 22}" font-size="15" fill="{FG}" font-family="monospace">{escape(step)}</text>')
        x += w
        if i < len(flow) - 1:
            p.append(f'<text x="{x + 6:.0f}" y="{y + 23}" font-size="15" fill="{MUTED}">→</text>')
            x += 26
    p.append("</svg>")
    return "\n".join(p)


def robots(names, color):
    return [(n, [], color) for n in names]


FILES = {
    # ---------- orquestrador ----------
    "rpa/orquestrador-cover.svg": card("// orquestração_de_robôs", "Orquestrador RPA", ["agenda", "fila", "VM", "robô", "log"], AMBER),
    "rpa/orquestrador.svg": diagram(
        "// como_o_orquestrador_funciona",
        "Agenda, dispara e acompanha cada robô — do horário marcado ao app.log",
        [
            ("1 · Agendar", [
                ("Celery Beat", ["horário por robô", "ou disparo via API"], BLUE),
                ("RabbitMQ", ["fila de execuções", "worker assíncrono"], BLUE),
            ]),
            ("2 · Controlar", [
                ("Django + Admin", ["cadastro robô ↔ VM", "status de cada execução", "SQL Server"], VIOLET),
                ("API de status", ["robô reporta início,", "fim, erro e relatório"], VIOLET),
            ]),
            ("3 · Executar", [
                ("VMs Windows (GCP)", ["4 de produção + 1 homolog", "faixa gráfica por VM"], AMBER),
                (".ps1 de disparo", ["git pull + venv", "a cada rodada"], AMBER),
            ]),
            ("4 · Sustentar", [
                ("Painel de sustentação", ["app.log lido da VM", "erros agrupados por tipo", "screenshots do robô"], TEAL),
                ("Chamados", ["dossiê pronto p/ análise", "só leitura"], TEAL),
            ]),
        ],
        "Django · Celery · RabbitMQ · SQL Server · Docker · 18 mil+ execuções registradas",
        AMBER,
    ),
    # ---------- RPAHub ----------
    "rpa/rpahub-cover.svg": card("// biblioteca_comum", "RPAHub", ["web", "desktop", "OCR", "@Retry", "log"], PINK),
    "rpa/rpahub.svg": diagram(
        "// rpahub_·_o_padrão_da_casa",
        "Uma biblioteca, todos os robôs: o problema comum se resolve uma vez",
        [
            ("Robô", [
                ("Regra de negócio", ["só o que é específico", "do processo"], BLUE),
            ]),
            ("Automação", [
                ("WebAutomation", ["Selenium + esperas", "inteligentes"], PINK),
                ("WindowsAutomation", ["pywinauto · UIA", "apps nativos (Delphi/VCL)"], PINK),
                ("DesktopAutomation", ["imagem + OCR Tesseract", "onde não há seletor"], PINK),
            ]),
            ("Contrato", [
                ("communication", ["status no orquestrador", "ciclo de vida padrão"], VIOLET),
                ("@Retry · logger", ["resiliência a falha de rede", "log no mesmo formato"], VIOLET),
            ]),
            ("Sistemas", robots(["ERPs desktop e web", "CRM e BPM", "portais fiscais", "planilhas e e-mail"], TEAL)),
        ],
        "pip install via git · versão única importada por todo o parque",
        PINK,
    ),
    # ---------- robôs ----------
    "rpa/fiscal-cover.svg": card("// robôs_fiscais", "Fiscal & Contábil", ["NF-e/CT-e", "guias", "lançamento"], GREEN),
    "rpa/fiscal.svg": diagram(
        "// 8_robôs_·_fiscal_&_contábil",
        "Notas, fretes, guias e compromissos lançados sem digitação",
        [
            ("ERP desktop · NBS", robots(["Lançamentos fiscais"], GREEN)),
            ("ERP web · DealerNet", robots(["NF de máquinas (XML)", "Compromissos via BPM", "Fatura de frete", "Montagem de faturas", "Emissão de guias"], GREEN)),
            ("Consórcio · NewCon", robots(["Lançamentos fiscais"], GREEN)),
            ("BPM · Sydle", robots(["Cadastro de CT-e"], GREEN)),
        ],
        "guias em portais públicos (Dootax, GNRE, SEFAZ) · fila de aprovação no BPM · idempotência: lançar 2× é pior que não lançar",
        GREEN,
        arrows=False,
    ),
    "rpa/financeiro-cover.svg": card("// robôs_financeiros", "Financeiro & Consórcio", ["extrato", "conciliação", "baixa"], BLUE),
    "rpa/financeiro.svg": diagram(
        "// 12_robôs_·_financeiro_&_consórcio",
        "Baixas, depósitos e cotas conciliados e registrados todo dia",
        [
            ("Consórcio · NewCon", robots(["Baixa de cotas (3 parceiros)", "Cotas em atraso", "Pix e cartão", "Devolução de recursos", "Propostas não pagas", "Baixas diversas"], BLUE)),
            ("ERP web · DealerNet", robots(["Títulos cedidos a fundo", "Títulos de CNH", "Recebimento de depósitos", "Limpeza de NF e-commerce"], BLUE)),
            ("ERP desktop · NBS", robots(["Depósitos"], BLUE)),
        ],
        "entrada: planilhas de e-mail, banco de dados e APIs · desktop por UIA, web por Selenium",
        BLUE,
        arrows=False,
    ),
    "rpa/comercial-cover.svg": card("// robôs_comerciais", "Comercial & Operação", ["lead", "CRM", "proposta", "OS"], VIOLET),
    "rpa/comercial.svg": diagram(
        "// 6_robôs_·_comercial_&_operação",
        "Leads, propostas, OS e acessos — do portal da montadora ao CRM",
        [
            ("CRM · Syonet", robots(["Leads: portal → CRM", "Filas do plantão SDR", "Entrega de documentos"], VIOLET)),
            ("ERP desktop · NBS", robots(["Propostas de veículos"], VIOLET)),
            ("ERP web · DealerNet", robots(["Abertura de OS"], VIOLET)),
            ("Multi-sistema", robots(["Inativação de desligados"], VIOLET)),
        ],
        "robôs web e desktop no mesmo orquestrador · chamados abertos no BPM quando precisa de gente",
        VIOLET,
        arrows=False,
    ),
}

if __name__ == "__main__":
    for rel, content in FILES.items():
        f = OUT / rel
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(content, encoding="utf-8")
        print("ok", rel)
