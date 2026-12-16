# Build only the local PDFs used as publication figures, never the paper PDFs.
Jekyll::Hooks.register :site, :post_read do |site|
  figures = site.data.fetch("publications", []).filter_map { |paper| paper["figure"] }
  files = site.static_files.to_h { |file| [file.relative_path, file] }
  figures.uniq.each do |path|
    pdf = files[path]
    next unless pdf && pdf.extname.downcase == ".pdf"

    preview = "#{pdf.path}.svg"
    next if File.exist?(preview) && File.mtime(preview) >= File.mtime(pdf.path)

    Jekyll.logger.info "Publication figure:", path
    unless system("python3", site.in_source_dir("_scripts", "publication_preview.py"), pdf.path)
      raise Jekyll::Errors::FatalException, "Cannot render #{path}. See README.md for PDF setup."
    end

    # Jekyll has already scanned the source tree on the first build.
    unless files.key?("#{path}.svg")
      site.static_files << Jekyll::StaticFile.new(site, site.source, File.dirname(path), "#{pdf.name}.svg")
    end
  end
end
