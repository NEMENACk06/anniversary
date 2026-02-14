class PagesController < ApplicationController
  def home
  end

  def story
    @memories = Memory.all
  end

  def letter
  end

  def gallery
    @memories = Memory.all
  end

  def surprise
  end
end
