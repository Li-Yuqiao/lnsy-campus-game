#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
剧情模式单块打包 + index.html 幂等注入/重放脚本（本线专用，不动 campus-src 与并行线块）。

用法（仓库根目录执行）：
  python story-src/build_story.py            # 从 story-src 组装并就地写入 index.html（CRLF 保留）
  python story-src/build_story.py --check    # 校验当前 index.html 与 story-src 构建结果一致

冲突 rebase 回放：在 `git checkout --ours index.html`（rebase 中 --ours 指 origin/main）后执行本脚本即可把本线剧情块与入口按钮重放到最新上游基线上，保留全部并行提交。
"""
import io
import os
import sys
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
INDEX = os.path.join(ROOT, 'index.html')

JS_PARTS = [
    '00_assets.js',
    '01_data.js',
    '02_save.js',
    '03_world.js',
    '04_stealth.js',
    '05_play.js',
    '06_ui.js',
    '07_runner.js',
]

# Chapter script files loaded in order (Batch 1..5)
CHAPTER_PARTS = [
    'ch0_prologue.js',
    'ch1_school.js',
    'ch2_bell.js',
    'ch3_1949a.js',
    'ch4_club.js',
    'ch5_midnight_lib.js',
    'ch6_mist.js',
    'ch7_1949b.js',
    'ch8_eve.js',
    'ch9_night89.js',
    'ch10_truth.js',
    'ch_extra.js',
]

START_MARK = '/* AKE_STORY_START */'
END_MARK = '/* AKE_STORY_END */'


def read_utf8(p):
    with io.open(p, encoding='utf-8', newline='') as f:
        return f.read().replace('\r\n', '\n')


def build_block():
    css = read_utf8(os.path.join(HERE, 'story.css')).strip('\n')
    if '`' in css:
        raise RuntimeError('Backtick found in story.css; escape before embedding')
    lines = [START_MARK, '/* 云游实验园 · 剧情模式「明心知往」本线独立块（由 story-src/build_story.py 生成，请勿手改 index.html 内本块） */', '(() => {']
    lines.append('const STORY_CSS = `' + css + '`;')
    for part in JS_PARTS:
        p = os.path.join(HERE, part)
        if not os.path.isfile(p):
            raise RuntimeError('Missing JS part: ' + part)
        txt = read_utf8(p)
        lines.append('\n/* ---- ' + part + ' ---- */\n' + txt.strip('\n'))
    lines.append('\n/* ---- 章节剧本 ---- */')
    for part in CHAPTER_PARTS:
        p = os.path.join(HERE, part)
        if os.path.isfile(p):
            lines.append('/* ---- ' + part + ' ---- */\n' + read_utf8(p).strip('\n'))
    # Boot launcher at the end so chapters are all registered first
    lines.append('\n/* ---- 启动入口（在所有章节注册后执行） ---- */')
    lines.append('try { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => STR.installStartButton()); else STR.installStartButton(); } catch (e) { console.error("[ST] boot button err", e); }')
    lines.append('})();')
    lines.append(END_MARK)
    block = '\n'.join(lines) + '\n'
    if '</script' in block.lower():
        raise RuntimeError('Literal </script found inside block')
    return block


def button_html():
    return '<button id="btn-story" type="button" style="background:linear-gradient(135deg,#a4382c,#7c251c);color:#fff6e4;border-color:rgba(232,199,122,.85)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M8 7h8M8 11h6"/></svg><span>剧情模式</span></button>'


def apply_to_html(raw):
    s = raw.replace('\r\n', '\n')
    block = build_block()

    # 1) Start-screen button (only if missing; preserve all parallel buttons)
    if 'id="btn-story"' not in s:
        anchor = '<button id="btn-enter">进入校园</button>'
        assert s.count(anchor) == 1, 'Expected single #btn-enter anchor, got %d' % s.count(anchor)
        s = s.replace(anchor, anchor + '\n          ' + button_html(), 1)

    # 2) Replace or insert marked block in module top-level (outside campus-src markers)
    if START_MARK in s:
        a = s.index(START_MARK)
        b = s.index(END_MARK, a) + len(END_MARK)
        # normalize surrounding newline so re-runs are byte-identical
        while b < len(s) and s[b] == '\n':
            b += 1
        s = s[:a] + block + s[b:]
    else:
        marker = '/* AKD_BLOCK_END */'
        assert s.count(marker) == 1, 'Expected single AKD_BLOCK_END anchor'
        pos = s.index(marker) + len(marker)
        s = s[:pos] + '\n\n' + block + s[pos:].lstrip('\n')

    return s


def main():
    check_only = '--check' in sys.argv
    raw_lf = read_utf8(INDEX)
    out_lf = apply_to_html(raw_lf)

    # Syntax check extracted module code via node --check on temp .mjs in _tools dir
    if not check_only:
        mod_code = out_lf.split('<script type="module">', 1)[1].split('</script>', 1)[0]
        tmp_mjs = os.path.join(os.path.dirname(ROOT), '_tools', 'ny', 'st_check.mjs')
        os.makedirs(os.path.dirname(tmp_mjs), exist_ok=True)
        with io.open(tmp_mjs, 'w', encoding='utf-8', newline='\n') as f:
            f.write(mod_code)
        try:
            subprocess.run(['node', '--check', tmp_mjs], check=True)
        finally:
            try:
                os.remove(tmp_mjs)
            except OSError:
                pass

        # Idempotency check in-memory: applying twice must yield identical LF string
        assert apply_to_html(out_lf) == out_lf, 'apply_to_html is not idempotent!'

    if check_only:
        if out_lf != raw_lf:
            print('STORY BLOCK OUT OF SYNC: run python story-src/build_story.py')
            sys.exit(1)
        print('Story block in sync (%d chars)' % len(out_lf))
        return

    # Write back CRLF on disk like existing repo convention
    with io.open(INDEX, 'w', encoding='utf-8', newline='') as f:
        f.write(out_lf.replace('\n', '\r\n'))
    print('Story block applied to index.html (%d -> %d chars LF)' % (len(raw_lf), len(out_lf)))


if __name__ == '__main__':
    main()
