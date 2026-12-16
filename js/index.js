$('#sendMessageButton').on('click', function() {
  var name = $('#name').val();
  var subject = $('#subject').val();
  var emailBody = $('#message').val();


  if (name === '') {
    $('#name_error').text('Please enter your name.');
  } else {
    $('#name_error').text('');
  }

  if (subject === '') {
    $('#subject_error').text('Please enter your subject.');
  } else {
    $('#subject_error').text('');
  }

  if (emailBody == '') {
    $('#message_error').text('Please enter your message.');
  } else {
    $('#message_error').text('');
  }

  if (name === '' || subject === '' || emailBody === '') {
    return false;
  } else {
    // Encode both fields so characters like & # % + and line breaks reach the mail app intact.
    var mailSubject = '[' + name + '] ' + subject;
    var mailBody = emailBody.replace(/\r?\n/g, '\r\n');
    window.location = 'mailto:sangphil.k@gmail.com' +
      '?subject=' + encodeURIComponent(mailSubject) +
      '&body=' + encodeURIComponent(mailBody);
  }
});

$( document ).ready(function() {
  $('#noticeModal').modal();
});