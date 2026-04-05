module.exports = grammar({
  name: 'calchemy',

  rules: {
    document: $ => repeat($._event_line),

    _event_line: $ => choice(
      $.event,
      $.empty_line,
    ),

    empty_line: $ => /\n/,

    event: $ => seq(
      $.date,
      optional($._times),
      optional($._rest),
    ),

    _times: $ => seq(
      $.time,
      optional($.time),
    ),

    _rest: $ => repeat1(choice(
      $.title_word,
      $.location,
      $.tag,
      $.rrule,
      $.exdate,
      $.hashtag,
      $.key_value,
    )),

    date: $ => /\d{4}-\d{2}-\d{2}/,
    time: $ => /\d{2}:\d{2}/,
    
    title_word: $ => /[a-zA-Z][a-zA-Z0-9_-]+/,

    location: $ => seq('@', /[a-zA-Z0-9_-]+/),
    tag: $ => seq('+', /[a-zA-Z0-9_-]+/),
    rrule: $ => seq('rrule:', /[A-Z=;_-]+/),
    exdate: $ => seq('exdate:', /\d{4}-\d{2}-\d{2}/),
    hashtag: $ => seq('#', /[a-zA-Z0-9_-]+/),
    key_value: $ => seq(/[a-zA-Z][a-zA-Z0-9_-]+/, ':', /[^ \t\n@+#]+/),
  },

  extras: $ => [/\s+/],
});