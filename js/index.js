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
    window.location = 'mailto:sangphil.k@gmail.com' + '?subject=[' + name + '] ' + subject + '&body=' + emailBody;
  }
});

$( document ).ready(function() {
  $('#noticeModal').modal();
});