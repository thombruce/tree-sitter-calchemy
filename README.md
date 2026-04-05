# tree-sitter-calchemy

Tree-sitter grammar for Calchemy calendar files (`.cal` format).

## Installation

### For Neovim with nvim-treesitter

1. Ensure nvim-treesitter is installed

2. Add this to your Neovim config (`init.lua`):

```lua
-- Add local parser
local parser_config = require('nvim-treesitter.parsers').get_parser_configs()
parser_config.calchemy = {
  install_info = {
    url = '/home/thombruce/Development/calchemy/tree-sitter-calchemy',
    files = {'src/parser.c'},
    branch = 'main',
  },
  filetype = 'cal',
}

-- Enable highlighting
require('nvim-treesitter.configs').setup {
  highlight = {
    enable = true,
    additional_vim_regex_highlighting = false,
  },
}

-- Set filetype for .cal files
vim.cmd [[
  augroup calchemy_filetype
    autocmd!
    autocmd BufNewFile,BufRead *.cal set filetype=cal
  augroup end
]]
```

3. Run `:TSInstall calchemy`

## Building

```bash
npm install
npx tree-sitter generate
npx tree-sitter test
```

## Grammar Overview

Parses Calchemy format:
```
YYYY-MM-DD HH:MM HH:MM Title @context +project rrule:FREQ... exdate:YYYY-MM-DD #hashtag
```

Nodes:
- `date` - YYYY-MM-DD
- `time` - HH:MM
- `title_word` - title text
- `location` - @context
- `tag` - +project
- `rrule` - rrule:FREQ=...
- `exdate` - exdate:YYYY-MM-DD
- `hashtag` - #tag

## Highlighting

The `queries/highlights.scm` file defines syntax highlighting:
- `date` → keyword (cyan)
- `time` → number (dim)
- `title_word` → string (white)
- `location` → type (purple)
- `tag` → tag (green)
- `rrule`, `exdate` → constant (yellow/orange)
- `hashtag` → label (pink)