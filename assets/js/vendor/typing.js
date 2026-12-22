jQuery(document).ready(function($) {
    //set animation timing
    var animationDelay = 2500,
      //loading bar effect
      barAnimationDelay = 3800,
      barWaiting = barAnimationDelay - 3000, //3000 is the duration of the transition on the loading bar - set in the scss/css file
      //letters effect
      lettersDelay = 50,
      //type effect
      typeLettersDelay = 150,
      selectionDuration = 500,
      typeAnimationDelay = selectionDuration + 800,
      //clip effect 
      revealDuration = 600,
      revealAnimationDelay = 1500;
  
    initHeadline();
  
  
    function initHeadline() {
      //insert <i> element for each letter of a changing word
      singleLetters($('.da-headline.letters').find('b'));
      //initialise headline animation
      animateHeadline($('.da-headline'));
    }
  
    function singleLetters($da_words) {
      $da_words.each(function() {
        var word = $(this),
          letters = word.text().split(''),
          selected = word.hasClass('is-visible');
        for (i in letters) {
          if (word.parents('.rotate-2').length > 0) letters[i] = '<em>' + letters[i] + '</em>';
          letters[i] = (selected) ? '<i class="in">' + letters[i] + '</i>' : '<i>' + letters[i] + '</i>';
        }
        var newLetters = letters.join('');
        word.html(newLetters).css('opacity', 1);
      });
    }
  
    function animateHeadline($headlines) {
      var duration = animationDelay;
      $headlines.each(function() {
        var headline = $(this);
  
        if (headline.hasClass('loading-bar')) {
          duration = barAnimationDelay;
          setTimeout(function() {
            headline.find('.da-words-wrapper').addClass('is-loading')
          }, barWaiting);
        } else if (headline.hasClass('clip')) {
          var spanWrapper = headline.find('.da-words-wrapper'),
            newWidth = spanWrapper.width() + 10
          spanWrapper.css('width', newWidth);
        } else if (!headline.hasClass('type')) {
          //assign to .cd-words-wrapper the width of its longest word
          var words = headline.find('.da-words-wrapper b'),
            width = 0;
          words.each(function() {
            var wordWidth = $(this).width();
            if (wordWidth > width) width = wordWidth;
          });
          headline.find('.da-words-wrapper').css('width', width);
        };
  
        //trigger animation
        setTimeout(function() {
          hideWord(headline.find('.is-visible').eq(0))
        }, duration);
      });
    }
  
    function hideWord($da_word) {
      var nextWord = takeNext($da_word);
  
      if ($da_word.parents('.da-headline').hasClass('type')) {
        var parentSpan = $da_word.parent('.da-words-wrapper');
        parentSpan.addClass('selected').removeClass('waiting');
        setTimeout(function() {
          parentSpan.removeClass('selected');
          $da_word.removeClass('is-visible').addClass('is-hidden').children('i').removeClass('in').addClass('out');
        }, selectionDuration);
        setTimeout(function() {
          showWord(nextWord, typeLettersDelay)
        }, typeAnimationDelay);
  
      } else if ($da_word.parents('.da-headline').hasClass('letters')) {
        var bool = ($da_word.children('i').length >= nextWord.children('i').length) ? true : false;
        hideLetter($da_word.find('i').eq(0), $da_word, bool, lettersDelay);
        showLetter(nextWord.find('i').eq(0), nextWord, bool, lettersDelay);
  
      } else if ($da_word.parents('.da-headline').hasClass('clip')) {
        $da_word.parents('.da-words-wrapper').animate({
          width: '2px'
        }, revealDuration, function() {
          switchWord($da_word, nextWord);
          showWord(nextWord);
        });
  
      } else if ($da_word.parents('.da-headline').hasClass('loading-bar')) {
        $da_word.parents('.da-words-wrapper').removeClass('is-loading');
        switchWord($da_word, nextWord);
        setTimeout(function() {
          hideWord(nextWord)
        }, barAnimationDelay);
        setTimeout(function() {
          $da_word.parents('.da-words-wrapper').addClass('is-loading')
        }, barWaiting);
  
      } else {
        switchWord($da_word, nextWord);
        setTimeout(function() {
          hideWord(nextWord)
        }, animationDelay);
      }
    }
  
    function showWord($da_word, $duration) {
      if ($da_word.parents('.da-headline').hasClass('type')) {
        showLetter($da_word.find('i').eq(0), $da_word, false, $duration);
        $da_word.addClass('is-visible').removeClass('is-hidden');
  
      } else if ($da_word.parents('.da-headline').hasClass('clip')) {
        $da_word.parents('.da-words-wrapper').animate({
          'width': $da_word.width() + 10
        }, revealDuration, function() {
          setTimeout(function() {
            hideWord($da_word)
          }, revealAnimationDelay);
        });
      }
    }
  
    function hideLetter($letter, $da_word, $bool, $duration) {
      $letter.removeClass('in').addClass('out');
  
      if (!$letter.is(':last-child')) {
        setTimeout(function() {
          hideLetter($letter.next(), $da_word, $bool, $duration);
        }, $duration);
      } else if ($bool) {
        setTimeout(function() {
          hideWord(takeNext($da_word))
        }, animationDelay);
      }
  
      if ($letter.is(':last-child') && $('html').hasClass('no-csstransitions')) {
        var nextWord = takeNext($da_word);
        switchWord($da_word, nextWord);
      }
    }
  
    function showLetter($letter, $da_word, $bool, $duration) {
      $letter.addClass('in').removeClass('out');
  
      if (!$letter.is(':last-child')) {
        setTimeout(function() {
          showLetter($letter.next(), $da_word, $bool, $duration);
        }, $duration);
      } else {
        if ($da_word.parents('.da-headline').hasClass('type')) {
          setTimeout(function() {
            $da_word.parents('.da-words-wrapper').addClass('waiting');
          }, 200);
        }
        if (!$bool) {
          setTimeout(function() {
            hideWord($da_word)
          }, animationDelay)
        }
      }
    }
  
    function takeNext($da_word) {
      return (!$da_word.is(':last-child')) ? $da_word.next() : $da_word.parent().children().eq(0);
    }
  
    function takePrev($da_word) {
      return (!$da_word.is(':first-child')) ? $da_word.prev() : $da_word.parent().children().last();
    }
  
    function switchWord($da_oldWord, $da_newWord) {
      $da_oldWord.removeClass('is-visible').addClass('is-hidden');
      $da_newWord.removeClass('is-hidden').addClass('is-visible');
    }
  });