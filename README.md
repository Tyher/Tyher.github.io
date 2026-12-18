# Yuhong Tan

[tyher.github.io](https://tyher.github.io/) is a bilingual personal website built with Jekyll and hosted on GitHub Pages.

## Editing the site

- Edit the English homepage in `_pages/about.md` and the Chinese translations in `assets/js/resume-i18n.js`.
- Configure the section links in `_data/navigation.yml` and replace the avatar at `images/profile.png`.
- The publication index and sitemap link to the papers in `_publications/`. The homepage has its own selected list.
- Edit shared styles in `assets/css/main.scss` and homepage styles in `_sass/_resume-home.scss`.

## Local preview

Install Ruby 3.3 with Bundler. On Windows, use RubyInstaller with Devkit.

```sh
bundle install
bundle exec jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Run `bundle exec jekyll build` to generate the static site in `_site/`.

The site was adapted from [AcademicPages](https://github.com/academicpages/academicpages.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). See [LICENSE](LICENSE).
