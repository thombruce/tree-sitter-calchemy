module.exports = grammar({
  name: 'calchemy',

  rules: {
    document: $ => repeat($._event_line),

    _event_line: $ => choice(
      $.completed_line,
      $.event,
      $.empty_line,
    ),

    empty_line: $ => /\n/,

    // Completed line: x followed by rest of line (treated as a single comment unit)
    completed_line: $ => seq('x', /.*/),

    // Event patterns - more specific patterns first
    event: $ => choice(
      // Case C: date time date [time] [rest] - multi-day with times (most specific)
      seq($.date, $.time, $.date, optional($.time), optional($._rest)),
      
      // Case B: date date [rest] - multi-day all day
      seq($.date, $.date, optional($._rest)),
      
      // Case A: date time [time] [rest] - single day with times
      seq($.date, $.time, optional($.time), optional($._rest)),
      
      // Case D: date [rest] - single day all day
      seq($.date, $._rest),
    ),

    _rest: $ => repeat1(choice(
      $.title_word,
      $.location,
      $.tag,
      $.rrule,
      $.exdate,
      $.hashtag,
      $.key_value,
      // Allow time in rest for edge cases
      $.time,
    )),

    date: $ => token(/\d{4}-\d{2}-\d{2}/),
    time: $ => token(/\d{2}:\d{2}/),
    title_word: $ => token(/[^ \t\n@+#:]+/),
    location: $ => token(seq('@', /[a-zA-Z0-9_-]+/)),
    tag: $ => token(seq('+', /[a-zA-Z0-9_-]+/)),
    rrule: $ => token(seq('rrule:', /[A-Z=;_-]+/)),
    exdate: $ => token(seq('exdate:', /\d{4}-\d{2}-\d{2}/)),
    hashtag: $ => token(seq('#', /[a-zA-Z0-9_-]+/)),
    key_value: $ => token(seq(/[a-zA-Z][a-zA-Z0-9_-]+/, ':', /[^ \t\n@+#]+/)),
  },

  extras: $ => [/\s+/],
  
  // Handle ambiguity between single-day and multi-day patterns
  conflicts: $ => [
    [$.event],
  ],
});