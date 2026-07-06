import DocPage from '../components/DocPage.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import { pageByPath } from '../data/pages.js'

const headings = [
  { id: 'foreignkey', label: 'ForeignKey' },
  { id: 'manytomany', label: 'ManyToMany' },
  { id: 'onetoone', label: 'OneToOne' },
  { id: 'forms-basics', label: 'Forms Basics' },
  { id: 'modelform', label: 'ModelForm' },
  { id: 'handling-post', label: 'Handling POST Requests' },
]

const foreignKey = `class Comment(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name="comments")
    author = models.CharField(max_length=100)
    body = models.TextField()`

const manyToMany = `class Tag(models.Model):
    name = models.CharField(max_length=50)

class Post(models.Model):
    title = models.CharField(max_length=200)
    tags = models.ManyToManyField(Tag, blank=True)`

const oneToOne = `from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    bio = models.TextField(blank=True)`

const contactForm = `from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    message = forms.CharField(widget=forms.Textarea)`

const modelForm = `from django import forms
from .models import Post

class PostForm(forms.ModelForm):
    class Meta:
        model = Post
        fields = ["title", "body", "published"]`

const handlingPost = `def create_post(request):
    if request.method == "POST":
        form = PostForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("post_list")
    else:
        form = PostForm()
    return render(request, "post_form.html", {"form": form})`

export default function RelationshipsForms() {
  return (
    <DocPage
      page={pageByPath['/relationships-forms']}
      headings={headings}
      lead="Real apps need models that reference each other, and a way for users to submit data — this page covers Django's relationship fields and its forms system."
    >
      <h2 id="foreignkey">ForeignKey</h2>
      <p>
        A <code>ForeignKey</code> is a many-to-one relationship — many comments belong to one post.{' '}
        <code>on_delete</code> tells Django what to do when the referenced row disappears:
      </p>
      <CodeBlock filename="models.py" lang="python" code={foreignKey} />
      <p>
        With <code>related_name</code> set, you can go from a post to its comments with{' '}
        <code>post.comments.all()</code>.
      </p>

      <h2 id="manytomany">ManyToMany</h2>
      <p>
        When either side can relate to many of the other — posts can have several tags, a tag can
        apply to several posts — use <code>ManyToManyField</code>:
      </p>
      <CodeBlock filename="models.py" lang="python" code={manyToMany} />

      <h2 id="onetoone">OneToOne</h2>
      <p>
        For an exact one-to-one pairing — a Profile extending Django's built-in User — use{' '}
        <code>OneToOneField</code>:
      </p>
      <CodeBlock filename="models.py" lang="python" code={oneToOne} />

      <h2 id="forms-basics">Forms Basics</h2>
      <p>
        A plain <code>Form</code> defines fields by hand — useful when the form doesn't map directly
        to a model:
      </p>
      <CodeBlock filename="forms.py" lang="python" code={contactForm} />

      <h2 id="modelform">ModelForm</h2>
      <p>
        When a form does map to a model, a <code>ModelForm</code> saves you from repeating every
        field — it reads them straight from the model:
      </p>
      <CodeBlock filename="forms.py" lang="python" code={modelForm} />

      <h2 id="handling-post">Handling POST Requests</h2>
      <p>
        In the view, check the request method, bind the form to the submitted data, validate, and
        save:
      </p>
      <CodeBlock filename="views.py" lang="python" code={handlingPost} />
      <p>
        Render it in the template with <code>{'{{ form.as_p }}'}</code> inside a{' '}
        <code>&lt;form method="post"&gt;</code>, remembering <code>{'{% csrf_token %}'}</code>.
      </p>
    </DocPage>
  )
}
